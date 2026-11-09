# UI primitives

Small, reusable Astro components belong here: buttons, tags, panels, disclosure controls, and similar primitives.

- Keep the API narrow and typed.
- Use slots for content rather than many content props.
- Use `class:list` for variants.
- Use tokens from `src/styles/tokens.css`; no component-specific palette.
- Keep interactive behavior accessible without JavaScript when possible.
- Do not add React/Tailwind/shadcn here unless that decision is explicitly approved.

Page-specific composites belong one level up in `src/components/`; one-off markup can stay in the page.
