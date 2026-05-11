revoke execute on function public.has_role(uuid, public.app_role) from public;
revoke execute on function public.has_role(uuid, public.app_role) from anon;
revoke execute on function public.has_role(uuid, public.app_role) from authenticated;

grant execute on function public.has_role(uuid, public.app_role) to postgres;
grant execute on function public.has_role(uuid, public.app_role) to service_role;

revoke execute on function public.handle_new_user_bootstrap() from public;
revoke execute on function public.handle_new_user_bootstrap() from anon;
revoke execute on function public.handle_new_user_bootstrap() from authenticated;

grant execute on function public.handle_new_user_bootstrap() to postgres;
grant execute on function public.handle_new_user_bootstrap() to service_role;