# Analytics & AI Portfolio

Anonymous, evidence-based engineering portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Content architecture

- `src/config/portfolio.json` — public identity, hero copy, domains, and privacy notice
- `src/i18n.ts` — English-to-Simplified-Chinese interface and portfolio copy
- `src/index.css` — shared warm-neutral palette, light/dark theme tokens, and component styles
- `src/data/projects.json` — project registry and publication controls
- `src/data/timeline.json` — professional development phases
- `src/data/skills.json` — evidence-based capability matrix
- `src/data/development_log.json` — manually maintained development checkpoints
- `src/components/` — reusable navigation, icon, header, and project-card components
- `src/views/` — five primary portfolio views

## Publication control

Every project has a `publication` flag and nullable `repositoryUrl`. A repository link is rendered only when both are set. The current audit found no repository suitable for public linking:

- Two supplied repositories were not anonymously readable.
- Two repositories were readable but exposed personal commit metadata and identity-bearing content.
- One readable repository also contained person-like sample customer records and addresses.

Repository links must remain disabled until code, data, documentation, assets, commit metadata, and collaboration permissions have been reviewed and remediated.

## Local checks

```bash
pnpm format
pnpm build
```

## Language and deployment handoff

- The header language button switches between English and Simplified Chinese. The selected language is saved in browser storage.
- New English interface or portfolio copy should be added to `src/i18n.ts` with a Chinese translation.
- This is a static Vite site. Build with `pnpm install --frozen-lockfile` and `pnpm build`, then deploy the generated `dist/` directory to a static hosting provider.
- No hosting provider, custom domain, or deployment credentials are configured in this repository.
- Do not publish a deployment or grant an operator access to the source repository until the privacy review below is complete. A sanitized deployment copy can be handed to an operations provider without exposing the original repository history or sample data.

## Visual references

- Color palette: [Coolors](https://coolors.co/c4af9e-b2aead-c6c1be-ccb5ab-c6aeaa)
- Icon style reference: [Dribbble cute icons](https://dribbble.com/tags/cute-icons)
- The flower and sparkle marks in the interface are original inline SVGs, not copied Dribbble assets.

## Privacy review checklist

- Search tracked files and generated assets for names, emails, addresses, institutions, and employer references.
- Review full Git history and commit author metadata.
- Confirm that demo data is synthetic, licensed, and free of person-like identifiers.
- Confirm permission to publish collaborative work.
- Verify project descriptions against source implementation.
- Run project-specific tests in clean environments.
- Add a repository URL only after the publication review passes.
