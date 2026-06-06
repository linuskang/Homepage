---
title: homelab 2026
date: '2026-05-29'
excerpt: 'things running in my homelab'
tags:
  - '2026'
  - 'homelab'
unlisted: false
---

heres are my main services running in my homelab.

# Homelab

I use Proxmox VE for everything, it makes it extremely easy to manage all of my LXC and VMs that I run with services.

For home, I mainly host everything with Docker on Compose. Public facing services typically end up on my VPS or on Vercel.

---

For services, I run:

- Gitea: Main repository registry outside of github
- Portainer: Container management
- Databasus: Database backups
- PocketID: Open ID server for my locally hosted apps.
- Cloudflared: Tunneling for public services
- Docmost: Note-taking. I've started using Obsidian a lot more recently however.
- Nginx Proxy Manager: Proxying. Might switch to Traefik soon.
- Seq: Logging
- RustFS: S3 Storage. Migrated from MinIO.
- Grafana: Logging Dash
- Uptime Kuma: Monitoring
- Tailscale: Zero Trust VPN
- Wireguard: VPN

I also run my own public facing apps on a VPS:

- Bubblymaps: Find Water Fountains Near You
- Quacky: Social Media, For Teens.
- Transit Now: Plots live locations of bus's from Translink APIs.
- Upstream: Simple and open logging

Those are publicly accessible for people to use.

---

I set up all of my LXCs running Ubuntu distros with my setup script:

```bash
curl -fsSL https://git.linus.my/r/scripts/raw/branch/master/install_essentials.sh | bash
```

which sets up:

- Docker w/ compose
- Nodejs
- npm
- Git
- Curl
- Wget

---

### Backups

All of my services with databases are backed up by Databasus daily, which gets dumped to my S3 bucket. Proxmox LXCs are also backed up to the bucket.

S3 is synced with a cloud drive, so everything is redundant.

---
