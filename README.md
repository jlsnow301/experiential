# UX

## Getting started

### Required tools

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/en/download/) (LTS)
- [pnpm](https://pnpm.io/installation) (Don't use corepack)
- [biome extension](https://biomejs.dev/guides/editors/first-party-extensions/) (You'll need this else you must run it manually)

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

## Contributing guide

Some basic guidelines for contributing to the project.

- [Contributing guide](.github/guides/contributing.md)

## Frontend docs

Check the docs here: [Frontend docs](.github/guides/frontend.md)

## Storybook guide

Run the storybook server to test components and pages in isolation:

```bash
pnpm storybook
```

Open [http://localhost:6006](http://localhost:6006) with your browser to see the result.

### Writing stories

Check the docs here: [Storybook](https://storybook.js.org/docs/get-started/whats-a-story)
