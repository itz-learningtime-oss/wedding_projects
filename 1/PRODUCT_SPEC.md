# Product spec (condensed)

The full 123-section master specification is the permanent product contract. This file records how
it is being executed.

## Vision

One creator processes many client projects. Upload memories once → the system understands them →
it helps create the story → it builds the experience → the creator directs → the client receives a
finished cinematic website.

## Verticals

Weddings first. `projects.type` already supports engagement, anniversary, birthday, baby shower,
family, corporate, travel, memorial and custom — nothing in the engines is wedding-specific.

## Modes

* **Creator Studio** — dashboard, clients, projects, media, analysis, story, scenes, themes,
  preview, QA, publish, settings.
* **Client experience** — the published site at `/experience/<slug>`. A richer client portal
  (feedback, change requests, approvals) is PLANNED.

## Lifecycle

`NEW → IMPORTING → PROCESSING → ANALYZING → MEDIA_READY → STORY_GENERATING → STORY_REVIEW →
STORY_APPROVED → EXPERIENCE_GENERATING → PREVIEW → QA → READY_TO_PUBLISH → PUBLISHED → ARCHIVED`

## Approval gates

1. Media analysis reviewed 2. Story approved 3. Preview approved 4. Publishing approved.
Automation stops at every gate.

## Explicitly out of scope for now

Billing, marketplace, white-label branding UI, analytics, multi-studio SaaS. The database and
service interfaces are shaped so these can be added without a rewrite.
