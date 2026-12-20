-- Branch candidate. Run in an isolated Supabase project before production.
-- Load the reviewed course in this private schema; never bundle its paid content or key in the web root.
begin;

create schema rsm_matrimony_private;
revoke all on schema rsm_matrimony_private from public, anon, authenticated;

create table rsm_matrimony_private.release (
  version integer primary key check (version > 0),
  active boolean not null default false
);

create unique index rsm_matrimony_one_active_release
  on rsm_matrimony_private.release (active) where active;

create table rsm_matrimony_private.step (
  version integer not null references rsm_matrimony_private.release,
  position integer not null check (position between 1 and 57),
  title text not null check (btrim(title) <> ''),
  body jsonb not null check (jsonb_typeof(body) = 'object'),
  primary key (version, position)
);

create table rsm_matrimony_private.question (
  version integer not null,
  position integer not null,
  ordinal integer not null check (ordinal between 1 and 50),
  prompt text not null check (btrim(prompt) <> ''),
  choices text[] not null check (
    array_ndims(choices) = 1 and array_lower(choices, 1) = 1
    and cardinality(choices) between 2 and 6 and array_position(choices, null) is null
  ),
  correct integer not null check (correct between 1 and cardinality(choices)),
  explanation text not null check (btrim(explanation) <> ''),
  primary key (version, position, ordinal),
  foreign key (version, position) references rsm_matrimony_private.step
);

create table rsm_matrimony_private.progress (
  user_id uuid not null references auth.users on delete cascade,
  version integer not null references rsm_matrimony_private.release,
  passed_through integer not null default 0 check (passed_through between 0 and 57),
  completed_at timestamptz,
  certificate_id uuid unique,
  primary key (user_id, version),
  check (
    (passed_through = 57 and completed_at is not null and certificate_id is not null)
    or (passed_through < 57 and completed_at is null and certificate_id is null)
  )
);

alter table rsm_matrimony_private.release enable row level security;
alter table rsm_matrimony_private.step enable row level security;
alter table rsm_matrimony_private.question enable row level security;
alter table rsm_matrimony_private.progress enable row level security;
revoke all on all tables in schema rsm_matrimony_private from public, anon, authenticated;

-- Published content is read-only at runtime. Activation validates the complete 57-step bank.
create function rsm_matrimony_private.validate_activation()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if new.active and exists (
    select 1 from generate_series(1, 57) as step_number(position)
    where not exists (
      select 1 from rsm_matrimony_private.step s
      where s.version = new.version and s.position = step_number.position
    ) or exists (
      select 1
      from generate_series(1, case
        when step_number.position = 57 then 50
        when step_number.position % 7 = 0 then 15 else 3 end) as q_number(ordinal)
      where not exists (
        select 1 from rsm_matrimony_private.question q
        where q.version = new.version and q.position = step_number.position
          and q.ordinal = q_number.ordinal
      )
    ) or exists (
      select 1 from rsm_matrimony_private.question q
      where q.version = new.version and q.position = step_number.position
        and q.ordinal > case when step_number.position = 57 then 50
          when step_number.position % 7 = 0 then 15 else 3 end
    )
  ) then
    raise exception using errcode = '23514', message = 'The Matrimony release is incomplete';
  end if;
  return new;
end;
$function$;

create trigger rsm_matrimony_verify_bank_on_activation
  before insert or update of active on rsm_matrimony_private.release
  for each row execute function rsm_matrimony_private.validate_activation();

create function public.rsm_matrimony_student(
  p_version integer default null,
  p_position integer default null,
  p_answers integer[] default null,
  p_activity_confirmed boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_email text;
  v_version integer;
  v_step rsm_matrimony_private.step;
  v_progress rsm_matrimony_private.progress;
  v_expected integer;
  v_questions jsonb;
  v_feedback jsonb;
  v_score integer;
begin
  select lower(btrim(email)) into v_email
  from auth.users
  where id = v_user and email_confirmed_at is not null and not is_anonymous;

  if v_email is null or not exists (
    select 1
      from public.rsm_course_access a
      join public.rsm_course_orders o on o.id = a.order_id
     where lower(btrim(a.student_email)) = v_email
       and a.course_id = 'money-matters-matrimony'
       and a.revoked_at is null and o.status = 'paid' and o.verified_at is not null
  ) then
    raise exception using errcode = '42501', message = 'Verified Matrimony enrollment required';
  end if;

  select version into v_version from rsm_matrimony_private.release where active for share;
  if v_version is null then
    raise exception using errcode = '55000', message = 'Course availability is pending';
  end if;
  if p_version is not null and p_version <> v_version then
    raise exception using errcode = '22023', message = 'The course version changed. Reload the course';
  end if;
  if p_answers is not null and (p_version is null or p_position is null) then
    raise exception using errcode = '22023', message = 'Version and checkpoint are required for grading';
  end if;

  insert into rsm_matrimony_private.progress (user_id, version)
    values (v_user, v_version) on conflict do nothing;
  select * into v_progress from rsm_matrimony_private.progress
    where user_id = v_user and version = v_version for update;

  if p_position is null then
    return jsonb_build_object(
      'version', v_version, 'passedThrough', v_progress.passed_through,
      'completedAt', v_progress.completed_at, 'certificateId', v_progress.certificate_id,
      'steps', (
        select jsonb_agg(jsonb_build_object('position', position, 'title', title)
          order by position) from rsm_matrimony_private.step where version = v_version
      )
    );
  end if;

  if p_position < 1 or p_position > least(v_progress.passed_through + 1, 57) then
    raise exception using errcode = '42501', message = 'Complete the previous checkpoint first';
  end if;

  v_expected := case when p_position = 57 then 50 when p_position % 7 = 0 then 15 else 3 end;
  select * into v_step from rsm_matrimony_private.step
    where version = v_version and position = p_position;
  if not found or exists (
    select 1 from generate_series(1, v_expected) as n
    where not exists (select 1 from rsm_matrimony_private.question
      where version = v_version and position = p_position and ordinal = n)
  ) or exists (
    select 1 from rsm_matrimony_private.question
    where version = v_version and position = p_position and ordinal > v_expected
  ) then
    raise exception using errcode = '55000', message = 'Checkpoint unavailable';
  end if;

  if p_answers is null then
    select jsonb_agg(jsonb_build_object('prompt', prompt, 'choices', choices) order by ordinal)
      into v_questions from rsm_matrimony_private.question
      where version = v_version and position = p_position;
    return jsonb_build_object(
      'title', v_step.title, 'body', v_step.body, 'questions', v_questions
    );
  end if;

  if cardinality(p_answers) <> v_expected or array_ndims(p_answers) <> 1
    or array_lower(p_answers, 1) <> 1 or exists (
      select 1 from rsm_matrimony_private.question
      where version = v_version and position = p_position
        and (p_answers[ordinal] is null or p_answers[ordinal] not between 1 and cardinality(choices))
    ) then
    raise exception using errcode = '22023', message = 'Answer every question with an available choice';
  end if;

  if p_position < 57 and p_position % 7 <> 0 and p_activity_confirmed is not true then
    raise exception using errcode = '22023', message = 'Confirm the lesson activity first';
  end if;

  select count(*) filter (where p_answers[ordinal] = correct),
    jsonb_agg(jsonb_build_object('correct', p_answers[ordinal] = correct, 'explanation', explanation)
      order by ordinal)
    into v_score, v_feedback from rsm_matrimony_private.question
    where version = v_version and position = p_position;

  if v_score = v_expected and p_position = v_progress.passed_through + 1 then
    update rsm_matrimony_private.progress
       set passed_through = p_position,
           completed_at = case when p_position = 57 then now() end,
           certificate_id = case when p_position = 57 then gen_random_uuid() end
     where user_id = v_user and version = v_version
     returning * into v_progress;
  end if;

  return jsonb_build_object(
    'score', v_score, 'total', v_expected, 'passed', v_score = v_expected,
    'feedback', v_feedback, 'passedThrough', v_progress.passed_through,
    'completedAt', v_progress.completed_at, 'certificateId', v_progress.certificate_id
  );
end;
$function$;

revoke all on function public.rsm_matrimony_student(integer, integer, integer[], boolean)
  from public, anon, authenticated;
grant execute on function public.rsm_matrimony_student(integer, integer, integer[], boolean)
  to authenticated;

commit;
