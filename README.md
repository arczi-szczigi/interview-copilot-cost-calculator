# Interview Copilot Cost Calculator

How much does live AI help in a job interview really cost **this month**? Monthly prices of AI interview copilots (Cluely, Final Round AI, LockedIn AI, Verve AI, Sensei AI, InterviewPlan, AceRound AI, Interview Copilot, Hinty) are hard to compare: some are unlimited, some sell hours, some sell one-time packs. This tiny Node script picks the cheapest **month-to-month** option of each tool for the number of interview hours you actually need.

Prices in [`prices.json`](prices.json) were read on each tool's official pricing page on **December 17, 2026**.

> Disclosure: maintained by the team behind [Hinty Voice Assistant](https://www.hinty.eu/assistant), one of the tools in the file. Hinty is treated like every other tool. Pull requests with corrections (and a link to the pricing page) are welcome.

## Usage

```bash
node index.js            # 1, 3 and 10 hours
node index.js 2 5 20     # your own numbers
```

No dependencies. Node 18+.

## Output (December 17, 2026)

```
1 hour(s) of live help this month
  $   7.00  InterviewPlan ($7 per hour, no subscription)
  $   9.90  AceRound AI (Starter Pack (60 min))
  $   9.99  Hinty Voice Assistant (Interview Pass (2 h, one-time))
  $  14.99  Interview Copilot (Light (5 h))
  $  39.99  Cluely (Pro (holiday sale, regular $66.99))
  $  44.99  Verve AI (Standard (5 x 60 min))
  $  69.99  LockedIn AI (Credits (400 min))
  $  89.00  Sensei AI (Pro (monthly))
  $ 150.00  Final Round AI (Pro (monthly))

10 hour(s) of live help this month
  $  19.99  Hinty Voice Assistant (Premium (10 h/month))
  $  19.99  Interview Copilot (Basic (10 h))
  $  39.99  Cluely (Pro (holiday sale, regular $66.99))
  $  70.00  InterviewPlan (10 x $7 per hour, no subscription)
  $  84.99  Verve AI (Pro (unlimited))
  $  89.00  Sensei AI (Pro (monthly))
  $  99.00  AceRound AI (10 x Starter Pack (60 min))
  $ 139.99  LockedIn AI (Unlimited)
  $ 150.00  Final Round AI (Pro (monthly))

20 hour(s) of live help this month
  $  29.99  Interview Copilot (Intensive (20 h))
  $  39.99  Hinty Voice Assistant (Super (30 h/month))
  $  39.99  Cluely (Pro (holiday sale, regular $66.99))
  ...
```

## What it does not include

- **Yearly prepay.** Final Round AI drops to $25 a month and Cluely to $24.99 a month only if you pay for a year up front. Add those options to `prices.json` if that is your plan.
- **Free tiers.** Most tools have a few free minutes (see the list below); they rarely cover a whole interview.
- **Parakeet AI**, whose prices are shown only after sign-in since late November 2026.
- **Interview Coder** ($299 a month, read November 29), which targets coding rounds.

## Related

- [awesome-ai-interview-copilots](https://github.com/arczi-szczigi/awesome-ai-interview-copilots): the full list with free tiers, platforms and "alternatives to X" sections.
- [Comparison of 11 interview copilots with price per live hour](https://www.hinty.eu/assistant/compare).

## License

MIT
