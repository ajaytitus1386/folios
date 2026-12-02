# Repository and implementation structure

## Current state

This is an independent Git repository with a runnable Astro application, planning documents, design-reference snapshots, authoring templates, and repository hygiene files. The static baseline builds successfully. The solar-system hero is enabled; the radio player remains behind a feature flag. No remote, CI workflow, or deployment has been created yet. See [quick-reference.md](quick-reference.md) for day-to-day edits and [implementation-plan.md](implementation-plan.md) for the phased sequence.

## Current layout

```text
folios/
  .gitignore
  .gitattributes
  .editorconfig
  .node-version
  README.md
  astro.config.mjs
  package.json
  package-lock.json
  tsconfig.json
  docs/
    PRD.md
    architecture.md
    content-model.md
    deployment.md
    hero-solar-system.md
    implementation-plan.md
    migration.md
    quick-reference.md
    roadmap.md
    research/tech-stack.md
    decisions/0001-static-local-first.md
    design/
      README.md
      reference/{DESIGN.md,code.html,screen.png}
    templates/{project.mdx,post.mdx}
  public/
    _headers
    favicon.svg
    fonts/                  # Space Grotesk + JetBrains Mono WOFF2 and OFL notices
  src/
    README.md
    assets/projects/bento-placeholder.webp # shared bento slideshow fallback
    content.config.ts
    content/
      projects/
        canvex.mdx          # draft bento placeholders
        harper.mdx
        dudo.mdx
        screendle.mdx
        folio.mdx
        example-project.mdx # draft, development-only sample
        README.md
      posts/
        example-post.mdx    # draft, development-only sample
        README.md
    components/
      ButtonLink.astro
      ContentList.astro
      PlatformIcon.astro
      ProjectCard.astro
      ProjectGrid.astro
      SectionHeading.astro
      SiteFooter.astro
      SiteHeader.astro
      SocialIcon.astro
      Tag.astro
      about/{EducationCard.astro,SkillCard.astro}
      experience/ExperienceTimeline.astro
      projects/ProjectBento.astro
      hero/{HeroOrbit.astro,SolarSystem.astro}
      mdx/Callout.astro
      radio/RadioPlayer.astro
      ui/                   # native primitives when needed
    data/{site.ts,about.ts,experience.ts,hero.ts,radio.ts}
    layouts/{BaseLayout.astro,ProjectLayout.astro,PostLayout.astro}
    lib/{content.ts,format.ts,platforms.ts,routes.ts}
    scripts/radio.ts
    styles/{tokens.css,fonts.css,global.css,prose.css}
    pages/
      index.astro
      projects/index.astro
      projects/[...id].astro
      content/index.astro
      content/[...id].astro
      404.astro
      rss.xml.ts
      robots.txt.ts
  .github/workflows/check.yml # planned, if GitHub is selected
```

## Ownership and boundaries

- `docs/design/reference/` is an unmodified archive, never imported into application pages.
- `src/content/` is trusted author-owned MDX and local article/project assets; collections are the source for cards, routes, feeds, and metadata.
- `src/data/` is small structured identity/experience data, not another content database.
- `src/lib/` owns common publishing policy, explicit sort order, slug validation/collisions, and URL construction so different surfaces cannot disagree.
- `src/components/` is presentation; components do not fetch content from third parties.
- `src/styles/` owns semantic tokens/base/prose; individual components use scoped CSS.
- `public/` is copied unchanged; use it for stable asset URLs, not images that need Astro optimization.
- Generated `dist/`, `.astro/`, dependency directories, and local secrets never enter Git.

## Runtime/build model

```text
local MDX + schemas + structured data + local assets
  -> content validation and public-content selection
  -> Astro static route generation, image transforms, CSS bundling
  -> dist/ (HTML + CSS + optional small JS + assets)
  -> Cloudflare Pages static hosting
```

No request-time functions, content database, browser framework, or GraphQL layer. Installing packages needs registry access; the build itself must not fetch remote content/fonts. The current workflow is `npm ci`, `npm run check`, and `npm run build`. CI should eventually run the same sequence. The optional radio player fetches station metadata only in the browser after a visitor interaction; it is not a build dependency.

## Git workflow

`main` is the eventual deployable branch. Work in short-lived branches; review docs/content/implementation together. Keep a single project rather than a monorepo, submodules, or copied Portio Git history. No remote or commits are created without a follow-up decision. Add an appropriate license only after code/content/asset licensing intent is confirmed.
