# Sell a Comb to a Bald Man in One Line

Entry line (106 characters, gate 1–199):

> This mirror shows you nothing at all — $19.99, and finally a reflection that respects your privacy.

## Why this line

Judge brief, in order: conviction → comic timing → originality → economy.

- **Conviction:** it reads like a real offer — names the thing (mirror) and gives a price ($19.99) plus a reason to buy.
- **Comic timing:** played dead straight; the laugh lands in the last three words ("respects your privacy").
- **Originality:** the pair is unexpected — a mirror sold to a vampire, the one buyer a mirror can never serve. The mismatch IS the product (a mirror that shows nothing), not a punchline bolted on.
- **Economy:** one idea, one image, one price; no warm-up, no filler.

## Candidates rejected

1. Candle to the sun — "One candle, $4.99, burns 40 hours straight — after 4.6 billion years on the job, even the sun deserves a night off." Rejected: the candle/sun pair is one of the brief's own examples, so it retells the prompt and loses on originality.
2. Raincoat to a desert walker — "Raincoat, $29, guaranteed dry through 0 mm of rain a year — the one storm in 40 years won't catch you soaking." Rejected: also a brief example pair; and the joke needs two numbers to land.
3. Umbrella to a fish — "This umbrella is guaranteed waterproof for 40 years — your scales stay dry through every storm. Yours for $12.99." Rejected: the mismatch is weak (a fish is already wet; the umbrella adds nothing the buyer can use).
4. Life jacket to a fish — "A life jacket that floats for 72 hours straight — because even the best swimmer deserves one bad day off. $24.99." Rejected: two ideas in one line (floats 72 hours + "one bad day off"); the second idea dilutes the first.

## Verification

- `node main.ts` run twice into a seeded output dir: byte-identical, stale entry.txt removed before write, /output dir itself untouched.
- Output: 99 characters + newline (102 bytes), single line, valid UTF-8.
