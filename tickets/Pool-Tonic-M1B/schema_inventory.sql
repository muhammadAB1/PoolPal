-- Pool Tonic M1B / MB-01 through MB-04.
-- OPTIONAL SCHEMA METADATA COLLECTOR FOR AN AUTHORIZED LOCAL OR STAGING DATABASE.
-- Read-only transaction. No reads of customer/auth/storage object rows. No DDL/DML,
-- function bodies, policy expressions, defaults, object paths, passwords or secrets.
-- Names and schema structure are still private. Review locally before sharing.
-- This is no replacement for a schema-only baseline or role-based policy tests.
-- Add any other API-exposed custom schema to the filter after confirming its purpose.
-- Target scope: public and metadata-only for auth.users, storage.objects/buckets.
begin transaction read only;
set local statement_timeout = '30s';
set local lock_timeout = '3s';
set local search_path = pg_catalog;

select 'server_major' as section, current_setting('server_version_num')::integer / 10000 as postgres_major;

-- Relation inventory: include all app-exposed relation types. A view can bypass
-- underlying RLS depending on owner and invoker options. Inspect views separately.
select 'relation' as section, n.nspname as schema_name, c.relname as relation_name,
       c.relkind as kind, c.relrowsecurity as rls_enabled,
       c.relforcerowsecurity as rls_forced,
       coalesce(c.reloptions @> array['security_invoker=true']::text[],false) as invoker_view_option,
       pg_get_userbyid(c.relowner) as relation_owner
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where c.relkind in ('r','p','v','m','f','S')
 and (n.nspname='public' or (n.nspname='auth' and c.relname='users')
    or (n.nspname='storage' and c.relname in ('objects','buckets')))
order by schema_name,relation_name;

-- No default expressions or generated expressions included.
select 'column' as section, n.nspname as schema_name, c.relname as relation_name,
       a.attname as column_name, format_type(a.atttypid,a.atttypmod) as data_type,
       a.attnotnull as not_null, a.atthasdef as has_default,
       a.attidentity as identity_kind, a.attgenerated as generated_kind
from pg_class c join pg_namespace n on n.oid=c.relnamespace
join pg_attribute a on a.attrelid=c.oid
where c.relkind in ('r','p','v','m','f') and a.attnum>0 and not a.attisdropped
 and (n.nspname='public' or (n.nspname='auth' and c.relname='users')
    or (n.nspname='storage' and c.relname in ('objects','buckets')))
order by schema_name,relation_name,a.attnum;

-- Enum types only, omit enum labels in shareable output; inspect allowed values
-- privately when reconciling pool environment and sanitizer.
select 'enum_type' as section,n.nspname as schema_name,t.typname as type_name,count(*) as label_count
from pg_type t join pg_namespace n on n.oid=t.typnamespace
join pg_enum e on e.enumtypid=t.oid where n.nspname='public'
group by n.nspname,t.typname order by type_name;

-- RLS policy inventory. This reveals names/roles and the existence of predicates
-- only. The developer must separately inspect USING/WITH CHECK definitions.
select 'policy' as section, schemaname as schema_name,tablename as relation_name,
       policyname,permissive,roles,cmd,(qual is not null) as has_using,
       (with_check is not null) as has_with_check
from pg_policies
where schemaname='public' or (schemaname='auth' and tablename='users')
   or (schemaname='storage' and tablename in ('objects','buckets'))
order by schema_name,relation_name,policyname;

-- Role metadata and effective privileges (including inherited or table-wide grants).
-- A privilege is not proof of policy authorization. Actual role sessions are required.
select 'role' as section,rolname,rolsuper,rolbypassrls,rolinherit
from pg_roles where rolname in ('anon','authenticated','service_role') order by rolname;

select 'schema_privilege' as section,n.nspname as schema_name,r.rolname,
       has_schema_privilege(r.oid,n.oid,'USAGE') as can_use,
       has_schema_privilege(r.oid,n.oid,'CREATE') as can_create
from pg_namespace n cross join pg_roles r
where n.nspname in ('public','auth','storage') and r.rolname in ('anon','authenticated','service_role')
order by schema_name,r.rolname;

select 'table_privilege' as section,n.nspname as schema_name,c.relname as relation_name,r.rolname,
       has_table_privilege(r.oid,c.oid,'SELECT') as can_select,
       has_table_privilege(r.oid,c.oid,'INSERT') as can_insert,
       has_table_privilege(r.oid,c.oid,'UPDATE') as can_update,
       has_table_privilege(r.oid,c.oid,'DELETE') as can_delete,
       has_table_privilege(r.oid,c.oid,'TRUNCATE') as can_truncate
from pg_class c join pg_namespace n on n.oid=c.relnamespace cross join pg_roles r
where c.relkind in ('r','p','v','m','f') and r.rolname in ('anon','authenticated','service_role')
 and (n.nspname='public' or (n.nspname='auth' and c.relname='users')
    or (n.nspname='storage' and c.relname in ('objects','buckets')))
order by schema_name,relation_name,r.rolname;

-- Effective column access highlights writable membership, owner IDs, parent IDs,
-- timestamps and derived fields. RLS still determines which actual rows are reachable.
select 'column_privilege' as section,n.nspname as schema_name,c.relname as relation_name,
       a.attname as column_name,r.rolname,
       has_column_privilege(r.oid,c.oid,a.attnum,'SELECT') as can_select,
       has_column_privilege(r.oid,c.oid,a.attnum,'INSERT') as can_insert,
       has_column_privilege(r.oid,c.oid,a.attnum,'UPDATE') as can_update
from pg_class c join pg_namespace n on n.oid=c.relnamespace
join pg_attribute a on a.attrelid=c.oid cross join pg_roles r
where c.relkind in ('r','p','v','m','f') and a.attnum>0 and not a.attisdropped
 and n.nspname='public' and r.rolname in ('anon','authenticated')
order by relation_name,a.attnum,r.rolname;

-- PK, unique, FK and CHECK metadata. Do not include check expression text.
select 'constraint' as section,n.nspname as schema_name,c.relname as relation_name,
       k.conname,k.contype,k.convalidated,
       array(select a.attname from unnest(k.conkey) with ordinality u(attnum,ord)
             join pg_attribute a on a.attrelid=k.conrelid and a.attnum=u.attnum order by u.ord) as columns,
       fn.nspname as referenced_schema,fc.relname as referenced_relation,
       array(select a.attname from unnest(k.confkey) with ordinality u(attnum,ord)
             join pg_attribute a on a.attrelid=k.confrelid and a.attnum=u.attnum order by u.ord) as referenced_columns,
       k.confdeltype as fk_delete_action,k.confupdtype as fk_update_action,
       k.condeferrable,k.condeferred
from pg_constraint k join pg_class c on c.oid=k.conrelid
join pg_namespace n on n.oid=c.relnamespace
left join pg_class fc on fc.oid=k.confrelid left join pg_namespace fn on fn.oid=fc.relnamespace
where n.nspname='public'
order by relation_name,k.conname;

-- Index keys, flag expression/partial indexes without disclosing expression text.
select 'index' as section,n.nspname as schema_name,c.relname as relation_name,
       ic.relname as index_name,am.amname as access_method,i.indisunique,i.indisprimary,i.indisvalid,
       (i.indexprs is not null) as has_expression,(i.indpred is not null) as is_partial,
       array(select coalesce(a.attname::text,'[expression]')
             from unnest(i.indkey::smallint[]) with ordinality u(attnum,ord)
             left join pg_attribute a on a.attrelid=i.indrelid and a.attnum=u.attnum
             where u.ord<=i.indnkeyatts order by u.ord) as key_columns
from pg_index i join pg_class c on c.oid=i.indrelid
join pg_namespace n on n.oid=c.relnamespace join pg_class ic on ic.oid=i.indexrelid
join pg_am am on am.oid=ic.relam where n.nspname='public'
order by relation_name,index_name;

-- Trigger metadata for app tables and auth profile bootstrap. No definitions/bodies.
select 'trigger' as section,n.nspname as schema_name,c.relname as relation_name,
       t.tgname,t.tgenabled,pn.nspname as function_schema,p.proname as function_name
from pg_trigger t join pg_class c on c.oid=t.tgrelid
join pg_namespace n on n.oid=c.relnamespace join pg_proc p on p.oid=t.tgfoid
join pg_namespace pn on pn.oid=p.pronamespace
where not t.tgisinternal and (n.nspname='public' or (n.nspname='auth' and c.relname='users')
    or (n.nspname='storage' and c.relname in ('objects','buckets')))
order by schema_name,relation_name,t.tgname;

-- RPC and privileged helper inventory. Inspect actual bodies securely. Presence of
-- a search_path setting is not proof that the setting or ownership check is safe.
select 'routine' as section,n.nspname as schema_name,p.proname as routine_name,
       pg_get_function_identity_arguments(p.oid) as signature_args,
       p.prokind,p.prosecdef as security_definer,pg_get_userbyid(p.proowner) as routine_owner,
       exists(select 1 from unnest(p.proconfig) s(setting) where s.setting like 'search_path=%') as sets_search_path,
       r.rolname,has_function_privilege(r.oid,p.oid,'EXECUTE') as can_execute
from pg_proc p join pg_namespace n on n.oid=p.pronamespace cross join pg_roles r
where n.nspname='public' and p.prokind in ('f','p') and r.rolname in ('anon','authenticated','service_role')
order by routine_name,signature_args,r.rolname;

-- Default grants apply to future objects. Check global and public schema defaults.
select 'default_privilege' as section,coalesce(n.nspname,'[global]') as schema_name,
       pg_get_userbyid(d.defaclrole) as creator_role,d.defaclobjtype,
       case when x.grantee=0 then 'PUBLIC' else pg_get_userbyid(x.grantee) end as grantee,
       x.privilege_type,x.is_grantable
from pg_default_acl d left join pg_namespace n on n.oid=d.defaclnamespace
cross join lateral aclexplode(d.defaclacl) x
where d.defaclnamespace=0 or n.nspname='public'
order by schema_name,creator_role,d.defaclobjtype,grantee,x.privilege_type;

rollback;
