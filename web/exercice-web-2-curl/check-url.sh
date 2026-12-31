#!/usr/bin/env bash
set -euo pipefail

if [[ $# -eq 0 ]]; then
  echo "Usage : $0 <url>..." >&2
  exit 2
fi
exit_code=0
for url in "$@"; do
  if result=$(curl -sL -o /dev/null --max-time 10 -w '%{http_code} | type=%{content_type} | temps=%{time_total}s | redirections=%{num_redirects} | URL=%{url_effective}' -- "$url"); then
    echo "$result"
    code=${result%% *}
    if [[ "$code" -ge 400 ]]; then exit_code=1; fi
  else
    echo "injoignable : $url"
    exit_code=1
  fi
done
exit "$exit_code"
