---
title: 'the new portfolio site & new stuff ive built'
date: '2026-05-22'
excerpt: 'new software ive been making and a official welcome to my new portfolio! v5.'
tags:
  - '2026'
  - 'portfolio'
  - 'upstream'
  - 'k2tools'
  - 'create-k2-app'
unlisted: false
---

# the new portfolio site & new stuff i've built

hey!

Ive been building a lot of stuff recently, and moving everything to the new v5 portfolio website, so i thought i should give yall a update

## The folio

This is my new portfolio site!

This is the 5th iteration of my portfolio site, and I'm still migrating stuff to this new site.

It's still built in Nextjs, with vanilla react components and I decided to give Claude Code a try and make it code the site itself. I have to say, its pretty impressive.

There are small UI bugs and tweaks that I had to fix though, no big issues.

the old portfolio site will still be at https://linuskang.au for **social links**. ill archive all the previous blog posts on the old site but i will no longer be posting there.

I'm still thinking of cool things to add to my folio, if you have something cool that u want me to add, feel free to shoot me a email at m@linus.my

## new stuff ive made

whilst creating a lot of nextjs apps for internal usage, and publicly available production apps, ive found myself to be using using the **t3 stack by theo** a lot more recently, however i wanted something tailored to my own opionated stack. so as any good developer would do....

i created **npx create-k2-app**, a fork of **create-t3-app** that inserts my own tech stack for easy project setup. Feel free to try it, just run:

```bash
npx create-k2-app@latest your-app-name
```

also, ive made a new command utility for some stuff i occasionally need, like creating hashes and secrets for better auth.

this package is called ``k2tools``! try it using

```bash
npx k2tools@latest
```
a menu will pop up to show you available commands.

Also, the **Upstream** logging app ive been using internally has finally been released to the public! create a free account at https://lkang.au/upstream.

i will open source it soon after i finish cleaning up the codebase for prod.

### whats next with k2?

planning on making the **k2 stack**, my heavily opinionated tech stack for building saas and everyday apps. stay tuned for that .

# thats all for now.

bye bye