<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into Postfire, a Next.js App Router tweet generator app. The following changes were made:

- **`instrumentation-client.js`** — Created: initializes PostHog on the client using the Next.js 15.3+ instrumentation pattern with reverse proxy, exception capture, and debug mode in development.
- **`lib/posthog-server.js`** — Created: singleton server-side PostHog client used in API routes.
- **`next.config.mjs`** — Updated: added `/ingest/*` reverse proxy rewrites so analytics requests route through the app rather than directly to PostHog, improving ad-blocker resilience.
- **`components/Hero.jsx`** — Updated: captures `tweet_generate_clicked`, `tweet_generated`, `tweet_generation_failed`, `example_chip_clicked`, and passes `X-POSTHOG-DISTINCT-ID` / `X-POSTHOG-SESSION-ID` headers to the API for client-server correlation.
- **`components/OutputCard.jsx`** — Updated: captures `tweet_copied` with the tweet style (viral, funny, founder, thread).
- **`app/api/generate/route.js`** — Updated: reads the correlation headers and captures `server_tweet_generation_completed` with the server-side PostHog client.
- **`.env.local`** — Created: stores `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST`.

## Events

| Event | Description | File |
|---|---|---|
| `tweet_generate_clicked` | User clicks the Generate button | `components/Hero.jsx` |
| `tweet_generated` | Generation API returned successfully | `components/Hero.jsx` |
| `tweet_generation_failed` | Generation API call threw a client-side error | `components/Hero.jsx` |
| `tweet_copied` | User copied a generated tweet variant (style property: viral/funny/founder/thread) | `components/OutputCard.jsx` |
| `example_chip_clicked` | User clicked an example chip to prefill the input | `components/Hero.jsx` |
| `server_tweet_generation_completed` | All 4 AI completions finished on the server | `app/api/generate/route.js` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/1650498)
- [Tweet generations over time](/insights/K2LcTTAy) — daily trend of generate clicks vs successful generations
- [Generation success funnel](/insights/GQWeUVlV) — conversion rate from Generate click to returned result
- [Copies by tweet style](/insights/TIkeQZGX) — which style (viral/funny/founder/thread) users copy most
- [Generation failures](/insights/4sNxMZYm) — track error rate over time
- [Example chip clicks](/insights/vUAbPYoP) — which example prompts drive the most usage

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
