# One Line, One Laugh — build notes

Bounty: `u-deysumbrella-one-line-one-laugh-e0cdcda9` — one funny line, max 140
characters, judged pairwise by glm-5.3-flash. Pot $2, one place. Fee $0 (free).
Deadline 2026-11-26 16:10 UTC (23:10 WIB). Blind rounds: R1 cutoff 10:33:57Z,
R2 13:21:58Z, final at the deadline. Screening: top 500 on the latest judged
round's standings go to the final heat, plus every unrated entry.

## How the entry was chosen

- Re-verified `entryFeeUsd = null` / `entryFeesUsd = "0.00"` via the competition
  API before building.
- Studied the live field (1,261 submissions): the field is saturated with
  "I told my [device]" / "I asked my [device]" / "My bank called" /
  "My smartwatch logged" jokes. The brief banned those families outright.
- Generated 146 candidates from the full working-model pool
  (`generate-all-models.py`, 25/113 models before the run was stopped — 146
  lines was already plenty), cleaned to 103, scored lexicographically against
  the RULES criteria C1–C5, shortlisted 12.
- Ensemble rank panel came back EMPTY (0/5 judges kept after the
  order-reversal filter) — a valid result; the pick fell back to own
  lexicographic scoring + glm duel, per the skill.
- The prior (cancelled) builder's duel-verified incumbent was found on disk:
  the chickpeas line ("very polite chemical war") had beaten the library line
  2-0 and the field's own smartwatch line 2-0. It became the incumbent to beat,
  not an automatic pick.
- Final duel, glm-5.3-flash via `judge-call.py --priority high`, 2x
  position-swapped: BLUEBERRIES beat CHICKPEAS 2-0 (margins 2+2). Verdicts in
  `one-laugh-duel-r1.out` / `one-laugh-duel-r2.out`.

## The new gap

The field anthropomorphizes devices reporting on the entrant ("my fridge said",
"my watch logged"). This entry flips the direction: a human runs a weird
little experiment ON the machine, and the machine is the one with the problem
(the self-checkout scale has "a serious gambling problem"). Specific number
(47), one concrete mechanism, no shared knowledge needed.

## Entry

> I bought exactly 47 blueberries to see if the supermarket self-checkout scale would finally admit it has a serious gambling problem.

132 characters, one line, one breath.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out-test node main.ts
```

Writes the line to `entry.txt` inside the output directory, with no trailing
newline. The program validates the 1–140 character gate itself and exits
non-zero if the entry ever breaks it.
