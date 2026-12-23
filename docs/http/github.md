# GitHub users API

## What it is

The API is to get the user Irenosen-codes, name, id number emails and basically user information that is public.

## Successful request

### Command

```
curl -v https://api.github.com/users/Irenosen-codes
```

### Request

```
GET /users/Irenosen-codes HTTP/2
Host: api.github.com
User-Agent: curl/8.7.1
Accept: */*
```

### Response

```
HTTP/2 200
date: Mon, 21 Dec 2026 13:42:50 GMT
content-type: application/json; charset=utf-8
cache-control: public, max-age=60, s-maxage=60
vary: Accept,Accept-Encoding, Accept, X-Requested-With
etag: W/"7e241618de3104e8b00c1a2fb8e0df65a353da8f0daa3bdc4e280edd741dd86e"
last-modified: Tue, 03 Nov 2026 19:24:38 GMT
x-github-media-type: github.v3; format=json
x-github-api-version-selected: 2022-11-28
 access-control-expose-headers: ETag, Link, Location, Retry-After, X-GitHub-OTP, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Used, X-RateLimit-Resource, X-RateLimit-Reset, X-OAuth-Scopes, X-Accepted-OAuth-Scopes, X-Poll-Interval, X-GitHub-Media-Type, X-GitHub-SSO, X-GitHub-Request-Id, Deprecation, Sunset, Warning
access-control-allow-origin: *
strict-transport-security: max-age=31536000; includeSubdomains; preload
x-frame-options: deny
x-content-type-options: nosniff
x-xss-protection: 0
referrer-policy: origin-when-cross-origin, strict-origin-when-cross-origin
content-security-policy: default-src 'none'
server: github.com
accept-ranges: bytes
x-ratelimit-limit: 60
x-ratelimit-remaining: 39
x-ratelimit-used: 21
x-ratelimit-resource: core
x-ratelimit-reset: 1797863081
content-length: 1390
x-github-request-id: 7AA6:A75A7:33C8E37:4D6FF50:6B292CD9
x-github-edge-region: fra

```

Status line: `HTTP/2 200`
200, success. The user exist

| Header            | Value                           | What it means                                                                                                                                                                                                    |
| ----------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| content-type      | application/json; charset=utf-8 | the body is JSON text                                                                                                                                                                                            |
| cache-control     | public, max-age=60, s-maxage=60 | cache is like backup memory, max-age=60 tells anyone who saved a copy of this response that they may reuse that copy for 60 seconds before asking GitHub again. public means any cache is allowed to keep a copy |
| x-ratelimit-limit | 60                              | number of request i am allowed to send within the hour without logging in                                                                                                                                        |

### Body

```json
{
  "login": "Irenosen-codes",
  "id": 118403606,
  "node_id": "U_kgDOBw6yFg",
  "avatar_url": "https://avatars.githubusercontent.com/u/118403606?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Irenosen-codes",
  "html_url": "https://github.com/Irenosen-codes",
  "followers_url": "https://api.github.com/users/Irenosen-codes/followers",
  "following_url": "https://api.github.com/users/Irenosen-codes/following{/other_user}",
  "gists_url": "https://api.github.com/users/Irenosen-codes/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Irenosen-codes/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Irenosen-codes/subscriptions",
  "organizations_url": "https://api.github.com/users/Irenosen-codes/orgs",
  "repos_url": "https://api.github.com/users/Irenosen-codes/repos",
  "events_url": "https://api.github.com/users/Irenosen-codes/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Irenosen-codes/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Irenosen",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 5,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2022-11-16T23:24:50Z",
  "updated_at": "2026-11-03T19:24:38Z"
}
```

| Field      | What it means            |
| ---------- | ------------------------ |
| name       | name of user             |
| site_admin | is this user site-admin? |
| id         | user's Id                |

## Failing request

### Command

```
curl -i https://api.github.com/users/no-such-user-lade-0000
```

### Response

Status line: `HTTP/2 404 `
404, not found, client side error. There's no user with that name
