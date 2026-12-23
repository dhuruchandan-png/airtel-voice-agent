#!/usr/bin/env bash
cd "$(dirname "$0")/.." || exit 1
B=https://api-production-ace1b4c4.up.railway.app/v1
OUT=eval/captured
mkdir -p "$OUT"
fail=0
KEY='Authorization: Bearer mesa-s1-uafqLy8JSJ9kAeUh'

run() {
  local id=$1 want=$2 expr=$3 path=$4; shift 4
  local tmp code
  tmp=$(mktemp)
  [[ " $* " == *" Authorization:"* ]] || set -- "$@" -H "$KEY"
  code=$(curl -sS -m 20 -o "$tmp" -w '%{http_code}' "$@" "$B$path")
  if [[ $code == "$want" ]] && node -e 'const r=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));process.exit(eval(process.argv[2])?0:1)' "$tmp" "$expr" 2>/dev/null; then
    echo "PASS $id HTTP $code $(cat "$tmp")"
    cp "$tmp" "$OUT/$id.json"
  else
    echo "FAIL $id HTTP $code (wanted $want, $expr) $(cat "$tmp")"
    fail=1
  fi
  rm -f "$tmp"
}
post() { local id=$1 want=$2 expr=$3 path=$4 body=$5; run "$id" "$want" "$expr" "$path" -H 'Content-Type: application/json' -d "$body"; }
S='"summary":"No internet since morning. Line test shows ONT_LOS. Cable check did not help."'

run 01 200 'r.verified===true&&r.pincode==="560034"&&r.data_left_gb===2875&&r.data_total_gb===3300' '/telecom/accounts?mobile=9100000201&account_last4=4821'
run 02 200 'r.verified===true&&r.data_left_gb===0&&r.data_total_gb===50&&r.plan_expires_on==="2026-12-31"' '/telecom/accounts?mobile=9100000202&account_last4=1137'
run 03 200 'r.verified===true&&r.pincode==="400076"&&r.data_left_gb===3100&&r.data_total_gb===3300' '/telecom/accounts?mobile=9100000204&account_last4=3388'
run 04 200 'r.verified===false' '/telecom/accounts?mobile=9100000202&account_last4=0000'
run 05 404 'r.error==="ACCOUNT_NOT_FOUND"' '/telecom/accounts?mobile=9100000999&account_last4=1234'
run 06 200 'r.outage===true&&r.eta_spoken==="by 6 PM today"' '/telecom/outages?pincode=560034'
run 07a 200 'r.outage===false' '/telecom/outages?pincode=400076'
run 07b 200 'r.outage===false' '/telecom/outages?pincode=110017'
run 08 200 'r.outage===false&&r.area===null' '/telecom/outages?pincode=999999'
run 09 422 'r.error==="BAD_REQUEST"&&r.field==="pincode"' '/telecom/outages?pincode=5600'
post 10 200 'r.result==="fault"&&r.fault_code==="ONT_LOS"&&r.recommended_priority==="P2"' /telecom/line-test '{"mobile":"9100000204"}'
post 11 200 'r.result==="ok"' /telecom/line-test '{"mobile":"9100000201"}'
post 12 404 'r.error==="ACCOUNT_NOT_FOUND"' /telecom/line-test '{"mobile":"9100000999"}'
post 13 200 'r.created===true&&r.sla==="within 24 hours"&&r.ticket_id==="AT-42224"' /telecom/tickets "{\"mobile\":\"9100000204\",\"issue\":\"no_internet\",\"priority\":\"P2\",$S}"
post 14 200 'r.priority==="P3"&&r.sla==="within 48 hours"' /telecom/tickets "{\"mobile\":\"9100000204\",\"issue\":\"no_internet\",$S}"
post 15 422 'r.field==="issue"' /telecom/tickets "{\"mobile\":\"9100000204\",\"issue\":\"wifi\",\"priority\":\"P2\",$S}"
post 16 422 'r.field==="priority"' /telecom/tickets "{\"mobile\":\"9100000204\",\"issue\":\"no_internet\",\"priority\":\"P9\",$S}"
run 17 401 'r.error==="UNAUTHORIZED"' '/telecom/outages?pincode=400076' -H 'Authorization: Bearer wrong-key'
run 18 404 'r.error==="NOT_FOUND"' '/telecom/wrong-path'
run 19 200 'r.status===404&&r.error==="ACCOUNT_NOT_FOUND"' '/telecom/accounts?mobile=9100000999&account_last4=1234' -H 'X-Mesa-Soft-Errors: 1'
post extra-outage-ticket 200 'r.created===true&&r.priority==="P3"&&r.sla==="within 48 hours"' /telecom/tickets '{"mobile":"9100000201","issue":"no_internet","priority":"P3","summary":"No internet. Area outage told. Caller asked for a ticket."}'

[[ $fail == 0 ]] && echo "ALL PASS" || echo "SOME FAILED"
exit $fail
