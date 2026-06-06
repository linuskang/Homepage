---
title: open sourcing my bubbler database
date: '2026-05-31'
excerpt: 'releasing my database of over 155,000+ water bubblers mapped around the world, for free.'
tags:
  - '2026'
  - bubblymaps
unlisted: false
---

its been a while since the coding competition, so ive decided to publicly release my water bubbler database of over 155,000+ entries, with a free to use api.

> the api repo is also open source, [here](https://github.com/linuskang/open-bubbler-api)

# Open Bubbler API

ive kept things as simple as possible. the api url is at ``https://openbubbler.linus.my``

```json
{
  "name": "Open Bubbler API",
  "description": "Free, open API for 150,000+ water bubblers worldwide",
  "url": "https://openbubbler.linus.my",
  "version": "1",
  "endpoints": {
    "list": "GET /v1/bubblers",
    "nearby": "GET /v1/bubblers/nearby?lat=&lon=&radius=",
    "single": "GET /v1/bubblers/:id"
  },
  "docs": {
    "list_params": {
      "limit": "Number of results (default: 50, max: 500)",
      "offset": "Pagination offset (default: 0)",
      "amenity": "Filter by amenity string (e.g. spring+water)",
      "region": "Filter by region string (partial match)",
      "maintainer": "Filter by maintainer string (partial match)"
    },
    "nearby_params": {
      "lat": "Latitude (required)",
      "lon": "Longitude (required)",
      "radius": "Search radius in km (default: 1, max: 50)",
      "limit": "Number of results (default: 20, max: 200)"
    }
  }
}
```

you can query for bubblers like this:

```bash
curl https://openbubbler.linus.my/v1/bubblers
```

and it will return a list like so:

```json
{
  "total": 155774,
  "limit": 50,
  "offset": 0,
  "data": [
    {
      "id": 298,
      "name": "SANDGATE FORESHORES PARK",
      "latitude": -27.3295361899999,
      "longitude": 153.086701826,
      "description": "BUBBLER & 2 TAPS",
      "amenities": [],
      "image": null,
      "maintainer": "Brisbane City Council",
      "region": "Brisbane",
      "createdAt": "2025-10-02T01:50:11.394Z",
      "updatedAt": "2025-10-02T01:50:11.394Z"
    },
    ...
}
```

reminder that this api is completely free. i will try to update data frequently along with the bubbly database.