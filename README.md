# Nikhil Kudache — Portfolio

Next.js portfolio for selected software engineering, security, research, and homelab projects. The production Docker image uses Next.js standalone output and serves the site on port `3000`.

## Local development

```sh
npm ci --legacy-peer-deps
npm run dev
```

## Docker

Build and run locally:

```sh
docker build -t nikhil-portfolio:latest .
docker run --rm -p 3000:3000 nikhil-portfolio:latest
```

The Raspberry Pi 5 runs Linux ARM64. An Apple Silicon Mac can build that platform natively; when building from an x86 machine, specify the target with Buildx:

```sh
docker buildx build --platform linux/arm64 -t ghcr.io/OWNER/portfolio:latest --push .
```

In Portainer, deploy the pushed image and publish container port `3000` on the host port you want to use. Configure the Cloudflare Tunnel to route the public hostname to that host and port.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS
- Multi-stage Node 20 Alpine Docker image
- Raspberry Pi 5 / ARM64 deployment
