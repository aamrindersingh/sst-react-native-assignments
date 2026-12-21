select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products');

select relname, relrowsecurity
from pg_class
where relname in ('category', 'products');
