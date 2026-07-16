# next/swc drops the leading space of a JSX text node containing an HTML entity

Minimal reproduction. `app/page.tsx` is the whole repro — four variants, one of which loses a space.

```bash
npm install
npm run build          # Turbopack (Next 16 default)
grep -rhoE '"(AAA|BBB|DDD)"\}\),("[^"]{0,22}|" ","[^"]{0,18})' .next/server/chunks/ssr/*.js
```

Expected: every variant keeps its space. Actual:

```js
"AAA"}),"alpha’s tail."          // ← leading space GONE (text contains &rsquo;)
"BBB"})," bravo plain tail."     // ← leading space kept (no entity)
"DDD"})," ","delta’s tail."      // ← kept ({' '} workaround)
```

Renders as **`AAAalpha’s tail.`**

Also reproduces with `npm run build:webpack` and `npm run dev`, so it is the shared
`next/swc` transform rather than a bundler. Babel and standalone `@swc/core` both keep
the space.

See [ISSUE.md](./ISSUE.md) for the full write-up.
