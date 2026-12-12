#!/bin/bash
set -e

RUN_ID="${RUN_ID:-$(date +%Y%m%d-%H%M%S)}"

ARGS=()
for var in $(compgen -e | grep '^JMX_' || true); do
  prop="${var#JMX_}"
  ARGS+=("-J${prop,,}=${!var}")
done

echo "Run ID : ${RUN_ID}"
echo "Props  : ${ARGS[*]}"

exec jmeter -n \
  -t "tests/${TEST_FILE:?TEST_FILE is required}" \
  -l "results/${RUN_ID}.jtl" \
  -e -o "results/report-${RUN_ID}" \
  "${ARGS[@]}" "$@"
