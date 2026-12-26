-- Disposable empty database only. Run after migrations, never against Cloud.
begin;
do $$
declare
  buyer uuid := gen_random_uuid();
  visit uuid;
  visitor uuid := gen_random_uuid();
  attempt uuid;
  request_id uuid;
  p uuid := gen_random_uuid();
  q uuid := gen_random_uuid();
  extra uuid := gen_random_uuid();
  v uuid := gen_random_uuid();
  w uuid := gen_random_uuid();
  r uuid := gen_random_uuid();
  shipping jsonb := '{"fullName":"Internal QA","phone":"0000000000","address":"Test address"}';
  day_vn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  src public.traffic_source;
  cart jsonb;
  products uuid[];
  amount bigint;
  receipt jsonb;
  retry jsonb;
  report jsonb;
  i int;
  n int := 0;
begin
  if exists(select from public.orders) or exists(select from public.analytics_events)
    or exists(select from public.form_attempts) then raise exception 'Use an empty database'; end if;
  insert into auth.users(id) values (buyer);
  insert into public.admin_user_roles values (buyer,'admin');
  perform set_config('request.jwt.claim.sub',buyer::text,true);
  insert into public.products(id,name,slug,published,is_sample) values
    (p,'First',p::text,true,true),(q,'Second',q::text,true,true),(extra,'Removed',extra::text,true,true);
  insert into public.product_variants(id,product_id,name,price) values
    (v,p,'Small',10000),(w,p,'Large',15000),(r,q,'Regular',20000);

  -- One returning visitor, five sessions. All seven nonempty subsets per source.
  foreach src in array enum_range(null::public.traffic_source) loop
    visit := gen_random_uuid();
    for i in 1..3 loop
      perform public.record_event('test',gen_random_uuid(),'product_viewed',visitor,visit,src,p);
    end loop;
    for i in 1..7 loop
      attempt := gen_random_uuid();
      request_id := gen_random_uuid();
      select jsonb_agg(jsonb_build_object('product_id',product_id,'variant_id',variant_id,
        'quantity',qty,'unit_price',price) order by bit_id), array_agg(distinct product_id),
        sum(qty*price) into cart,products,amount
      from (values (1,p,v,2,10000),(2,p,w,1,15000),(4,q,r,1,20000))
        as lines(bit_id,product_id,variant_id,qty,price) where (i & bit_id)<>0;
      if i=7 then
        perform public.record_checkout_open('test',gen_random_uuid(),visitor,visit,src,attempt,array[p]);
        perform public.record_checkout_open('test',gen_random_uuid(),visitor,visit,src,attempt,products);
      end if;
      if (i<>7 and not public.record_checkout_open('test',gen_random_uuid(),visitor,visit,src,attempt,products))
        or public.record_checkout_open('test',gen_random_uuid(),visitor,visit,src,attempt,products)
        then raise exception 'Open or duplicate open failure % %',src,i; end if;
      if i%2=0 then
        perform public.record_event('test',gen_random_uuid(),'order_form_started',visitor,visit,src,products[1],attempt);
      end if;
      receipt := public.checkout_with_attempt('test',buyer,request_id,shipping,cart,amount,attempt,visitor,visit);
      retry := public.checkout_with_attempt('test',buyer,request_id,shipping,cart,amount,attempt,visitor,visit);
      if receipt->>'attributedSource' is distinct from src::text or retry ? 'attributedSource'
        or retry->>'id' is distinct from receipt->>'id' or (receipt->>'total')::bigint is distinct from amount
        then raise exception 'Submit/retry mismatch % %',src,i; end if;
      n := n+1;
      report := public.admin_analytics('test',day_vn,day_vn);
      if (report#>>'{daily,0,orders}')::int is distinct from n
        or (report#>>'{daily,0,opens}')::int is distinct from n
        or (select (s->>'orders')::int from jsonb_array_elements(report->'sources') s
          where s->>'source'=src::text) is distinct from i
        then raise exception 'Daily/source mismatch % %',src,i; end if;
    end loop;
  end loop;
  if report->>'converted' is distinct from '5' or report->>'completed' is distinct from '35'
    or exists(select from jsonb_array_elements(report->'sources') x
      where x->>'converted' is distinct from '1' or x->>'orders'<>'7')
    or not exists(select from jsonb_array_elements(report->'products') x where x->>'id'=p::text
      and x->>'views'='15' and x->>'viewers'='5' and x->>'buyers'='5' and x->>'completed'='30')
    or not exists(select from jsonb_array_elements(report->'products') x where x->>'id'=q::text
      and x->>'viewers'='0' and x->>'buyers'='0' and x->>'completed'='20')
    then raise exception 'Session metrics mismatch %',report; end if;
  if (report->>'totalUsers')::int is distinct from 1 or jsonb_array_length(report->'products')<>2
    or (select count(*) from public.analytics_events where name='order_form_submitted')<>35
    or exists(select from jsonb_each_text(report->'trafficSources') s where s.value<>'1')
    or exists(select from jsonb_array_elements(report->'products') x
      where x->>'orders' is distinct from x->>'opens'
        or (x->>'orders')::int is distinct from case when x->>'id'=p::text then 30 else 20 end)
    then raise exception 'Product/session mismatch %',report; end if;
  if public.admin_analytics('live',day_vn,day_vn)#>>'{daily,0,orders}' is distinct from '0'
    or public.admin_analytics('test',day_vn-1,day_vn-1)#>>'{daily,0,orders}' is distinct from '0'
    then raise exception 'Scope or period leakage'; end if;
  -- Abandoned cart, secondary product deleted before report.
  perform public.record_checkout_open('test',gen_random_uuid(),visitor,visit,src,gen_random_uuid(),array[p,extra]);
  delete from public.products where id=extra;
  report := public.admin_analytics('test',day_vn,day_vn);
  if not exists(select from jsonb_array_elements(report->'products') x where x->>'id'=extra::text
      and x->>'opens'='1' and x->>'orders'='0') or report#>>'{daily,0,orders}'<>'35'
    then raise exception 'Abandoned checkout miscount'; end if;
end;
$$;
rollback;
