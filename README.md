# Activision Contentstack Demo

A Next.js (App Router) proof of concept that renders Activision support/privacy pages from Contentstack content, with Live Preview support.

## Tech stack

- Next.js 16, React 19, TypeScript
- Contentstack Delivery SDK, Live Preview Utils
- Bun

## Getting started

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create your env file from the example:

   ```bash
   cp .env.example .env
   ```

3. Environment variables:

   ```bash
   NEXT_PUBLIC_CONTENTSTACK_API_KEY=        # Stack API key
   NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN= # Delivery token
   NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN=  # Preview token (needed for Live Preview)
   NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT=    # Environment name, e.g. development
   NEXT_PUBLIC_CONTENTSTACK_REGION=         # NA, EU, AU, AZURE-NA, AZURE-EU, GCP-NA or GCP-EU
   NEXT_PUBLIC_CONTENTSTACK_PREVIEW=        # true to enable Live Preview, otherwise false
   ```

4. Start the dev server:

   ```bash
   bun run dev
   ```

5. Build and start for production:

   ```bash
   bun run build
   bun run start
   ```
