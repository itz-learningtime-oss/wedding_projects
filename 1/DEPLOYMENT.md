# Deployment

## Studio vs generated experience

Two separate route trees:

* `/studio/**` — the creator's control system.
* `/experience/[slug]` — the client's site. Its own layout, its own renderer, and it reads only the
  published experience document. No dashboard code is shipped to the client route.

## DeploymentProvider

`src/services/publishing/index.ts`:

```ts
interface DeploymentProvider {
  publish({ projectId, slug, version, document }): Promise<{ url, logs }>;
  unpublish({ projectId, slug }): Promise<void>;
}
```

| Target | State |
| --- | --- |
| `local` (this deployment, private link) | implemented |
| Cloud Run / Firebase Hosting / Cloudflare Pages | PLANNED — interface ready, adapters not written |

Publishing writes a portable artifact (`projects/<id>/exports/experience-v<n>.json`) so the
experience can be redeployed anywhere without the studio database.

## Visibility

`UNPUBLISHED` · `PRIVATE_LINK` (unlisted) · `PASSWORD_PROTECTED` · `PUBLIC`.
Publishing requires: media present, story approved, experience built, preview approved and a QA run
with zero blocking errors. It is always an explicit human action.
