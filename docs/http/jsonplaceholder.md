# Jsonplaceholder

## What it is

a free fake API for practice that pretends to be a blog (posts, comments, users) and doesn't really save anything.

## Successful request

### Command

```
curl -v https://jsonplaceholder.typicode.com/posts/1
```

### Request

```
GET /posts/1 HTTP/2
Host: jsonplaceholder.typicode.com
User-Agent: curl/8.7.1
Accept: */*

```

### Response

Status line: `HTTP/2 200`
200 success. request went through.

| Header            | Value                           | What it means                                        |
| ----------------- | ------------------------------- | ---------------------------------------------------- |
| content-type      | application/json; charset=utf-8 | the body is in JSON text                             |
| date              | Mon, 21 Dec 2026 14:55:59 GMT   | current date and time                                |
| x-ratelimit-limit | 3600000                         | a count of requests: how many you're allowed to send |

### Body

```json
{
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
}
```

| Field | What it means        |
| ----- | -------------------- |
| title | the post's title     |
| id    | the post's id number |
| body  | the post's text      |

## POST request (creating a post)

### Command

```
curl -v -X POST https://jsonplaceholder.typicode.com/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "lade", "body": "my own words", "userId": 1}'
```

### Request

```
POST /posts HTTP/2
Host: jsonplaceholder.typicode.com
User-Agent: curl/8.7.1
Accept: */*
Content-Type: application/json
Content-Length: 54

```

### Body sent

```json
{ "title": "lade", "body": "my own words", "userId": 1 }
```

### Response

Status line: `HTTP/2 201`
201 created. A POST made a new thing

### Body returned

```json
{
  "title": "lade",
  "body": "my own words",
  "userId": 1,
  "id": 101
}
```

id is new in it

## Failing request

### Command

```
curl -v https://jsonplaceholder.typicode.com/posts/9999
```

### Response

Status line: `HTTP/2 404`
404 not found. No post 9999 exists (JSONPlaceholder only has 100 posts).
