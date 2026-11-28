# The World in One Day — Saturday, 28 November 2026

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/elpablo61/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![entries](https://make.fun/badge/news-image-20261128/elpablo61/news-image-20261128/entries.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/elpablo61/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

One image summing up the world's news of **Saturday, 28 November 2026** —
a newspaper front page drawn for the day.

**Lead:** an explosives depot blew up beside a middle school in Asadabad,
Kunar, Afghanistan — seven pupils killed, about 99 people hurt.

**Also in the picture:** Russia says it downed a record 1,246 Ukrainian
drones overnight as Kyiv offers a Black Sea ceasefire; Saudi defences shoot
down a Houthi missile aimed at Riyadh; Taiwan votes in local elections and
a nuclear-power referendum as China sends warplanes around the island;
Labor loses Victoria, Australia, after 12 years; Kenyan cult leader Paul
Mackenzie is found guilty over 123 deaths; Germany passes a record
€556 billion budget. Plus Gaza, Spain, Peru and Uganda in the ticker.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024 x 1024, under 1 MiB)
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, checking first that it is a PNG under
1 MiB. The image was drawn at build time from news reported on
28 November 2026 (AP, Reuters, BBC, NYT, AFP).

## License

MIT — see [LICENSE](LICENSE).
