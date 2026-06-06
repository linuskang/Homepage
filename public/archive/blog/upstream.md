---
title: 'introducing upstream: simple and open logging'
date: '2026-05-07'
excerpt: my new logging platform for saas
tags:
  - '2026'
  - projects
unlisted: false
---
Ive been working on a few personal saas project lately, and have been finding myself using discord webhooks for logging more then ever. It may not be professional, but it has everything i need to have simple application error and api logs.

However, ive been finding this to be a bit jank, and have tried a lot of different solutions like seq, datadog, and prometheus, but setup is too diffcult for a simple personal project.

So, ive made **upstream**, a simple open logging platform.

> wanting to try out the beta? go to https://lkang.au/upstream-beta and join the waitlist.

![10399](https://cdn.linus.my/blog/images/1778155942179-6lj7kswbhuy.png)

It has a full python and npm sdk, along with flexible apis drsigned to make logging as simple as possible for your small projects.

For node, install our sdk using
```bash
npm i @upstream/sdk
```
and follow the docs at https://docs.upstream.app

So yea, thats my alternative to seq.

Upstream will be open sourced after the beta period ends under the cc by-nc 4.0 license as a community edition. That will include a limited but generous feature set:
- 30,000 events per month
- unlimited storage for self hosted instances
- 30 days log retention
- 1 admin seat
- 1 project

If you want a managed hosted instance, we provide hobby and pro plans. The hobby plan includes:
- 10,000 events per month
- 2gb storage
- up to 14 days log retention
- 1 admin seat
- 1 project

if your wanting the full feature set, you can purchase a pro plan for $25/month, which allows you to use our managed hosted instance, including the following benefits:
- 500,000 events per month
- unlimited seats
- webhooks integration
- audit logs
- admin console
- 30gb storage space
- up to 180 days log retention
- custom domain
- cloud backups
- 10 projects

Or, buy the pro plan and use the license key to self host upstream on dedicated infra. Your choice!

If you hit your monthly quota on our managed instance, you can add extra usage credits to your upstream account in settings.

Stay tuned!