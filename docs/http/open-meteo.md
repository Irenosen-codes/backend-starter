# Open-Meteo

## What it is

the API gives weather: forecasts and current conditions (like temperature) for the place you choose with latitude and longitude

## Successful request

### Command

```
curl -v "https://api.open-meteo.com/v1/forecast?latitude=9.06&longitude=7.49&current=temperature_2m"

curl -s "https://api.open-meteo.com/v1/forecast?latitude=9.06&longitude=7.49&current=temperature_2m"|python3 -m json.tool

```

### Request

```
GET /v1/forecast?latitude=9.06&longitude=7.49&current=temperature_2m HTTP/1.1
Host: api.open-meteo.com
User-Agent: curl/8.7.1
Accept: */*

```

### Response

Status line: `HTTP/1.1 200 OK`
200 sucess. forcast was given

| Header                | Value                           | What it means                                                               |
| --------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| content-type          | application/json; charset=utf-8 | body is a JSON text                                                         |
| X-RateLimit-Limit     | 600.0                           | number of request that can be sent to open-meteo server in a 60 secs window |
| X-RateLimit-Remaining | 599.0                           | number of rate limit left to use                                            |

### Body (shortened)

```json
{
  "latitude": 9.033392,
  "longitude": 7.4740486,
  "generationtime_ms": 0.020503997802734375,
  "utc_offset_seconds": 0,
  "timezone": "GMT",
  "timezone_abbreviation": "GMT",
  "elevation": 481.0,
  "current_units": {
    "time": "iso8601",
    "interval": "seconds",
    "temperature_2m": "\u00b0C"
  },
  "current": {
    "time": "2026-12-21T14:15",
    "interval": 900,
    "temperature_2m": 34.5
  }
}
```

| Field     | What it means                                                       |
| --------- | ------------------------------------------------------------------- |
| latitude  | tells you how far north or south a location is from the equator     |
| longitude | tells you how far east or west a locationis from the prime meridian |
| current   | holds the current weather readings                                  |

## Failing request

### Command

```
curl -i "https://api.open-meteo.com/v1/forecast?latitude=999&longitude=7.49&current=temperature_2m"

```

### Response

Status line: `HTTP/1.1 400 Bad Request`
400 client said error the latitude given is wrong. Latitude must be in range of -90 to 90
