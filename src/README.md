# The Announcer - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    ANNOUNCER_REPORT=src/content ANNOUNCER_OUT=. STRICT=1 python3 src/build.py
    ANNOUNCER_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-voices.json`, `*-phrases.json`, `*-clocks.json`) become /voices/, /phrases/ and /clocks/, each also published as JSON.
The board on the front page and the "Say it" buttons live in `app.js`. They use the visitor's own speech synthesis, so no recordings are hosted here.
