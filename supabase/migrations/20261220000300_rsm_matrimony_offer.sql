-- Approved Matrimony offer. Checkout remains disabled until release authorization.
begin;

insert into public.rsm_course_catalog
  (id, title, entry_path, regular_payment_url, holiday_payment_url)
values (
  'money-matters-matrimony',
  'Right Side of Money 8 Week Money Matters in Matrimony Course',
  'money-matters-matrimony/student.html',
  'https://pay.bluevine.com/p/27327a76103b4f0384bfbf67c5b6c511',
  'https://pay.bluevine.com/p/27327a76103b4f0384bfbf67c5b6c511'
);

insert into rsm_matrimony_private.offer (course_id, amount_cents, enabled)
values ('money-matters-matrimony', 29700, false);

commit;
