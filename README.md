# The Announcer: whose voice is that at the station, the airport and in your phone?

Source and site for announcer.cold.fyi, a cold.fyi deep dive. How it builds: src/README.md.

## Finding things

After any build or edit, run `python3 src/findable.py` from the repo root. It reads `src/find.json` (page titles, front-page doors, heading wording, search words, links to other guides), updates the pages and writes `finds.json`. Safe to run twice.
