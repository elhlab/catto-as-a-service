# Catto as a service

A very very useless Cloudflare Worker which puts a random HTTP status cats from [http.cat](https://http.cat/) on an SVG, this was required, because a screenshot only has one cat which is not acceptable.

<img src="https://mew.elhlab.io/api/prod/v1/catto" width="500" alt="A random HTTP status cat with its status code and message above it.">

## How to use

| URL                           | What you get   |
| ----------------------------- | -------------- |
| `/api/prod/v1/catto`          | random catto   |
| `/api/prod/v1/catto?code=206` | specific catto |
| `/api/prod/v1/catto?code=999` | mean catto     |

Every card is an SVG, and the http cat is embbedded with base64 so it should work everywhere, where images are fethed without a forced cache:

```html
<img src="https://mew.elhlab.io/api/prod/v1/catto?code=201" width="500" alt="201, created.">
```

Catto's provided by [http.cat](https://http.cat/) :3
