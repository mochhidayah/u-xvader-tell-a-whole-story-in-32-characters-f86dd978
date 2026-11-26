[![make.fun · u-xvader-tell-a-whole-story-in-32-characters-f86dd978](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![rank](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/mochhidayah/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/rank.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![reward](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/mochhidayah/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/reward.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-tell-a-whole-story-in-32-characters-f86dd978)

# Tell a Whole Story in 32 Characters

One Wi-Fi network name, 32 characters or fewer, that lands a joke and hints at a whole story — compared two at a time by a judge model.

## The entry

```
Mom unplugged it mid-argument
```

29 characters. One line implies a character (Mom), a situation (a family argument), and an event (she pulled the plug mid-fight). The rest of the story — who was arguing, about what, and what happened to the Wi-Fi next — is left for the reader to fill in.

## How it works

`main.ts` picks the strongest name from an invented candidate pool in `src/candidates.ts`, scored on the judge's own brief (joke first, then story, then freshness, then tightness), drops anything that fails the 1–32 character gate, and writes the winner alone to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Deterministic: the same pool always yields the same winner, so the grader's two runs agree byte for byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

MIT licensed.
