# Bun + Next.js Compile Reproduction

Minimal reproduction case for attempting to compile a Next.js custom server into a Bun executable.

## Setup

```bash
bun install

bun run build

# Compile TypeScript to JavaScript (creates dist/server.js)
bun run build:server
```

## The Issue

Attempting to compile the custom server into an executable fails:

```bash
bun build --compile --minify --sourcemap ./dist/server.js
```

This produces errors like:

```
46 |     api = require('@opentelemetry/api');
                       ^
error: Could not resolve: "@opentelemetry/api". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\server\lib\trace\tracer.js:46:19

16 |       BasicEvaluatedExpression: require('webpack/lib/javascript/BasicEvaluatedExpression'),
                                             ^
error: Could not resolve: "webpack/lib/javascript/BasicEvaluatedExpression". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\compiled\webpack\webpack.js:16:41

18 |       ConcatenatedModule: require('webpack/lib/optimize/ConcatenatedModule'),
                                       ^
error: Could not resolve: "webpack/lib/optimize/ConcatenatedModule". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\compiled\webpack\webpack.js:18:35

35 |       sources: require('webpack').sources,
                            ^
error: Could not resolve: "webpack". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\compiled\webpack\webpack.js:35:24

64 | =>{"use strict";module1.exports=require("react-dom/server.edge")}},__webpack_module_cache__={};
                                                                                                ^
error: Could not resolve: "react-dom/server.edge". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\compiled\next-server\pages.runtime.dev.js:64:92

125 |     ReactServerDOMTurbopackServerEdge = require('react-server-dom-turbopack/server.edge');
                                                      ^
error: Could not resolve: "react-server-dom-turbopack/server.edge". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\server\route-modules\app-page\vendored\rsc\entrypoints.js:125:49

141 |     ReactServerDOMWebpackServerEdge = require('react-server-dom-webpack/server.edge');
                                                    ^
error: Could not resolve: "react-server-dom-webpack/server.edge". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\server\route-modules\app-page\vendored\rsc\entrypoints.js:141:47

1402 |         const prerender = require('react-dom/static.edge').prerender;
                                         ^
error: Could not resolve: "react-dom/static.edge". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\server\app-render\app-render.js:1402:35

2640 |     require('react-server-dom-webpack/client.edge');
                   ^
error: Could not resolve: "react-server-dom-webpack/client.edge". Maybe you need to "bun install"?
    at C:\dev\nextjs-bun-issue\node_modules\next\dist\server\app-render\app-render.js:2640:13

... (and many more similar errors)
```

The errors come from Next.js trying to dynamically require:
- **Webpack modules** from `next/dist/compiled/webpack/webpack.js`
- **React Server Components** runtime modules (`react-server-dom-webpack`, `react-server-dom-turbopack`)
- **React edge runtime** modules (`react-dom/server.edge`, `react-dom/static.edge`)
- **OpenTelemetry** for tracing
- **Build tools** like `critters`

## What Works

Running the server directly with Bun works fine:

```bash
bun run dev
```

Then visit http://localhost:3000

## Environment

- **Bun version**: Tried with 1.2.22 and 1.3.0
- **Next.js version**: 15.3.2
- **React version**: 18.2.0
- **OS**: Windows 10

## Expected Behavior

The `bun build --compile --minify --sourcemap ./dist/server.js` command should create a standalone executable that can run the Next.js application.

## Actual Behavior

The compilation fails with module resolution errors for Next.js internal dependencies (webpack modules, React Server Components runtime, OpenTelemetry, etc.).
