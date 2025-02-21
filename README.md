# UX

## Getting started

### Required tools

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/en/download/) (recommended: LTS)
- [pnpm](https://pnpm.io/installation) (recommended: Don't use corepack)
- [biome extension](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) (recommended: if you're using VSCode)

### Setup

1. Clone the repository

```bash
git clone https://github.com/jlsnow301/experiential.git
```

2. Install the dependencies:

```bash
pnpm install
```

3. Run the development server:

<kbd>CTRL</kbd><kbd>SHIFT</kbd><kbd>B</kbd> or CLI `pnpm dev`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Storybook

Run the storybook server to test components and pages in isolation:

```bash
pnpm storybook
```

Open [http://localhost:6006](http://localhost:6006) with your browser to see the result.

### Frontend guide

Check the docs here: [Frontend guide](.github/guides/frontend.md)

### Writing stories

Check the docs here: [Storybook](https://storybook.js.org/docs/get-started/whats-a-story)
