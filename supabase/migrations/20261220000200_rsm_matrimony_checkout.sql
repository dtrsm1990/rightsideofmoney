-- Candidate only. Catalog and offer rows are intentionally unseeded.
begin;

alter table public.rsm_course_catalog drop constraint rsm_course_catalog_id_check;
alter table public.rsm_course_catalog add constraint rsm_course_catalog_id_check
  check (id in ('um', 'c3d', 'inv', 'money-matters-matrimony'));

create table rsm_matrimony_private.offer (
  course_id text primary key references public.rsm_course_catalog(id)
    check (course_id = 'money-matters-matrimony'),
  amount_cents integer not null check (amount_cents > 0),
  enabled boolean not null default false
);

alter table rsm_matrimony_private.offer enable row level security;
revoke all on table rsm_matrimony_private.offer from public, anon, authenticated;

create function public.rsm_matrimony_create_order()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_email text;
  v_amount integer;
  v_payment_url text;
  v_order public.rsm_course_orders;
  v_course constant text := 'money-matters-matrimony';
begin
  select lower(btrim(email)) into v_email from auth.users
    where id = v_user and email_confirmed_at is not null and not is_anonymous;
  if v_email is null then
    raise exception using errcode = '42501', message = 'Sign in with a confirmed email';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));

  if exists (
    select 1 from public.rsm_course_access a join public.rsm_course_orders o on o.id = a.order_id
     where a.course_id = v_course and lower(btrim(a.student_email)) = v_email
       and a.revoked_at is null and o.status = 'paid' and o.verified_at is not null
  ) then
    return jsonb_build_object('alreadyEnrolled', true);
  end if;

  select o.amount_cents, c.regular_payment_url into v_amount, v_payment_url
    from rsm_matrimony_private.offer o join public.rsm_course_catalog c on c.id = o.course_id
    where o.course_id = v_course and o.enabled and c.entry_path = 'money-matters-matrimony/student.html';
  if v_amount is null or v_payment_url !~ '^https://pay[.]bluevine[.]com/p/[A-Za-z0-9]+$'
    or not exists (select 1 from rsm_matrimony_private.release where active) then
    raise exception using errcode = '55000', message = 'Enrollment is currently closed';
  end if;

  select * into v_order from public.rsm_course_orders
    where buyer_id = v_user and student_email = v_email
      and course_ids = array[v_course] and status = 'pending'
      and amount_cents = v_amount and payment_url = v_payment_url
    order by created_at desc limit 1;
  if v_order.id is null then
    if (select count(*) from public.rsm_course_orders
        where buyer_id = v_user and created_at > now() - interval '1 hour') >= 5 then
      raise exception using errcode = '54000', message = 'Too many recent order requests';
    end if;
    insert into public.rsm_course_orders (
      buyer_id, buyer_email, student_email, course_ids, amount_cents,
      payment_url, gift_note, marketing_opt_in
    ) values (v_user, v_email, v_email, array[v_course], v_amount, v_payment_url, '', false)
    returning * into v_order;
    insert into public.rsm_course_audit (order_id, actor_id, action, detail)
      values (v_order.id, v_user, 'order_created', 'Matrimony order awaiting manual Bluevine verification');
  end if;

  return jsonb_build_object('orderId', v_order.id, 'currency', v_order.currency,
    'amountCents', v_order.amount_cents, 'paymentUrl', v_order.payment_url);
end;
$function$;

revoke all on function public.rsm_matrimony_create_order() from public, anon, authenticated;
grant execute on function public.rsm_matrimony_create_order() to authenticated;

commit;
