# Security notes

Standing answers to the warnings `website-security-check.sh` raises on this repo, so they
are not re-investigated on every run. Review this file whenever Next is upgraded or the
hosting changes.

Last reviewed: 20 December 2026.

## Next advisories, accepted

`npm audit --omit=dev` reports one critical entry covering 26 advisories against
`next@14.2.35`. The advisory range is `<=15.5.28`, so no 14.x or 15.x release clears it.
The only clearing version is `next@16.5.3`, which npm itself flags as a breaking change.

Every advisory in the set is a server-runtime path: the Image Optimizer, Server Actions,
React Server Components, middleware, rewrites, WebSocket upgrades and custom servers.

This site is built with `output: 'export'` and `images.unoptimized`, so it ships as static
HTML and there is no Next server in production on either Vercel or Cloudflare Pages. None
of those code paths run, so none of the advisories are reachable here.

Upgrading to 16 is a real refactor rather than a bump, because `params` becomes a Promise
from 15 onward and `app/work/[slug]/page.tsx` reads `params.slug` synchronously, as does
`generateMetadata`.

**Revisit this the moment any of the following changes:** the build stops being a static
export, image optimisation is turned on, middleware or Server Actions are introduced, or
the site moves to a host that runs the Next server.

## dangerouslySetInnerHTML, resolved

`app/layout.tsx` writes the JSON-LD `Person` block with `dangerouslySetInnerHTML`.
`personJsonLd` is a hardcoded literal with no user, route or network input, and the payload
escapes `<` so it cannot close its own script tag. Keep the escape if the object is ever
made dynamic, and sanitise the input as well.

## Pinned dependencies

`overrides` in `package.json` holds two pins, both to clear advisories rather than for
features:

- `postcss` at `^8.5.23`, which also pulls `nanoid` past 3.3.18
- `source-map-js` at `^1.2.2`, for the event-loop denial of service advisory

Remove a pin only once the transitive dependency ships the fixed version on its own.

## Headers

Security headers are declared twice on purpose, in `vercel.json` and in `public/_headers`,
so the site carries the same headers whichever of the two hosts serves it. Change both
together.
