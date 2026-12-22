# DNS Time Machine

[Run a migration](https://bryanbarzola7.github.io/dns-time-machine/)

At 90 seconds the authoritative A record switches to a new address. Recursive resolvers may still answer with an old cached address. Change TTL and watch how customer traffic switches over. Play the timeline or scrub to a particular moment.

For the default 18 resolver cohorts, changing TTL from 60 seconds to 10 seconds reduces old replies after cutover from 36 to zero, but raises upstream queries from 74 to 290 over the 240-second experiment. Try shifting the cutover to a different point.

Each cohort queries every 15 seconds and uses a fixed positive TTL. No CNAMEs, negative caching, TTL changes mid-run, prefetch or serve-stale behavior are modeled. Documentation addresses are used throughout.

Open `index.html` locally. Run `node --test test.js` with Node.js 20+.
