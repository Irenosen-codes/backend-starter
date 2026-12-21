#!/usr/bin/env bash
set -euo pipefail


counter=0



code=$(curl -s -o /dev/null -w "%{http_code}" https://api.github.com/users/Irenosen-codes)


if [ "$code" = "200" ]; then
  echo "PASS github user $code"
else
  echo "FAIL github user $code"
  counter=$((counter + 1))
fi

code=$(curl -s -o /dev/null -w "%{http_code}" https://api.github.com/users/no-such-user-lade-0000)


if [ "$code" = "404" ]; then
  echo "PASS github missing user $code"
else
  echo "FAIL github missing user $code"
  counter=$((counter + 1))
fi

code=$(curl -s -o /dev/null -w "%{http_code}" "https://api.open-meteo.com/v1/forecast?latitude=9.06&longitude=7.49&current=temperature_2m")


if [ "$code" = "200" ]; then
  echo "PASS open-meteo abuja $code"
else
  echo "FAIL open-meteo abuja  $code"
  counter=$((counter + 1))
fi

code=$(curl -s -o /dev/null -w "%{http_code}" "https://api.open-meteo.com/v1/forecast?latitude=999&longitude=7.49&current=temperature_2m")


if [ "$code" = "400" ]; then
  echo "PASS open-meteo bad latitude $code"
else
  echo "FAIL open-meteo bad latitude $code"
  counter=$((counter + 1))
fi


code=$(curl -s -o /dev/null -w "%{http_code}" https://jsonplaceholder.typicode.com/posts/1)


if [ "$code" = "200" ]; then
  echo "PASS jsonplaceholder post 1 $code"
else
  echo "FAIL jsonplaceholder post 1 $code"
  counter=$((counter + 1))
fi

code=$(curl -s -o /dev/null -w "%{http_code}" https://jsonplaceholder.typicode.com/posts/9999)


if [ "$code" = "404" ]; then
  echo "PASS jsonplaceholder missing post (and expected 404) $code"
else
  echo "FAIL jsonplaceholder missing post (and expected 404) $code"
  counter=$((counter + 1))
fi

if [ "$counter" -gt 0 ]; then 
  exit 1
fi





