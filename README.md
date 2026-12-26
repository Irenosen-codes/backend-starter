# backend-starter

![CI](https://github.com/Irenosen-codes/backend-starter/actions/workflows/ci.yml/badge.svg)

This repository documents my backend engineering learning journey through practical exercises, tickets, and projects. It provides a guide to safe and organised development workflows, helping developers avoid common mistakes with Git, environment variables, dependency management, branching, and pull requests.

## HTTP docs

- [GitHub users API](docs/http/github.md)
- [Open-meteo weather API](docs/http/open-meteo.md)
- [JSONPlaceholder](docs/http/jsonplaceholder.md)

## Requirements docs

things you need before cloning

- node version(26)
- bruno

## Quick setup

- git clone https://github.com/Irenosen-codes/backend-starter.git
- cd backend-starter
- npm ci
- cp .env.example .env
- npm start

## Scripts

- npm start: starts the program
- npm test: runs the test scripts
- npm run lint: runs eslint
- npm run format: aplly the styles on your files
- npm run format:check: checks prettier formatting
- npm run typecheck: checks the types with TypeScript

## Project layout

```
backend-starter/
├── .github/workflows/ci.yml CI workflow
├── src/ app code
├── test/ tests
├── docs/http/ HTTP docs
├── bruno/ Bruno requests
├── scripts/ bash scripts
├── .env.example example environment variables
├── eslint.config.js ESLint settings
├── .prettierrc Prettier settings
└── package.json project ID card and scripts

```
