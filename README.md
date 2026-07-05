# RAG ZOU App

A NestJS backend scaffold for a retrieval-augmented generation workflow. The current codebase contains the API foundation and a placeholder URL scraping module that can later feed crawled page content into a RAG pipeline.

## Current Features

- NestJS 11 backend written in TypeScript.
- `GET /` health-style starter endpoint.
- `POST /scraper/url` endpoint for accepting a URL and returning a `ScrapedPage` response shape.
- Static `frontend/index.html` prototype page.
- Jest unit and e2e test setup.
- ESLint and Prettier configuration.

## Project Structure

```text
.
├── src/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   ├── main.ts
│   └── scraper/
│       ├── dto/scrape-url.dto.ts
│       ├── scraper.controller.ts
│       ├── scraper.module.ts
│       ├── scraper.service.ts
│       └── types/scraped-page.type.ts
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── frontend/
│   └── index.html
├── backend/
│   └── duplicate NestJS backend scaffold
├── package.json
└── README.md
```

The root NestJS app is the primary runnable project. The `backend/` folder currently mirrors the same NestJS scaffold and should be treated as duplicate code unless the project later decides to move the backend there permanently.

## Requirements

- Node.js 20 or newer recommended.
- npm.

## Installation

```bash
npm install
```

## Running the Backend

Start the API in development mode:

```bash
npm run start:dev
```

By default, the server listens on port `3000`.

```text
http://localhost:3000
```

To use a different port:

```bash
PORT=4000 npm run start:dev
```

## API Endpoints

### `GET /`

Returns the starter response:

```text
Hello World!
```

### `POST /scraper/url`

Accepts a URL payload and returns the current scraped-page response shape.

Request:

```bash
curl -X POST http://localhost:3000/scraper/url \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

Response:

```json
{
  "url": "https://example.com",
  "title": "",
  "text": "",
  "links": [],
  "scrapedAt": "2026-07-05T00:00:00.000Z"
}
```

The scraper service is currently a placeholder. It echoes the submitted URL and returns empty `title`, `text`, and `links` fields. Real HTML fetching, parsing, content extraction, and validation still need to be implemented.

## Frontend Prototype

A standalone HTML prototype is available at:

```text
frontend/index.html
```

Open that file directly in a browser to view the current static page. It is not yet wired to the NestJS API.

## Available Scripts

```bash
npm run start        # Start the NestJS app
npm run start:dev    # Start with file watching
npm run start:debug  # Start in debug watch mode
npm run build        # Compile TypeScript to dist/
npm run start:prod   # Run the compiled app from dist/
npm run lint         # Run ESLint with auto-fix
npm run format       # Format source and test files
npm run test         # Run unit tests
npm run test:e2e     # Run e2e tests
npm run test:cov     # Run tests with coverage
```

## Testing

Run unit tests:

```bash
npm run test
```

Run e2e tests:

```bash
npm run test:e2e
```

Run coverage:

```bash
npm run test:cov
```

## Development Notes

- `src/scraper/dto/scrape-url.dto.ts` currently defines a simple `url` field with no validation decorators.
- `src/scraper/scraper.service.ts` does not fetch remote pages yet.
- CORS is not enabled in `src/main.ts`; add it before connecting a browser frontend hosted on a different origin.
- No database, vector store, embedding provider, or LLM provider is configured yet.

## Suggested Next Steps

1. Add DTO validation for scraper requests.
2. Implement real page fetching and HTML parsing in `ScraperService`.
3. Normalize scraped content into chunks for retrieval.
4. Add persistence for documents, chunks, and metadata.
5. Add embeddings and a vector search layer.
6. Connect the frontend to the backend API.

## License

This project is currently marked as `UNLICENSED` in `package.json`.
