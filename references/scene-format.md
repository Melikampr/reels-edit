# scenes.json

A list of scenes, back to back (`b` of one = `a` of the next), in seconds on the output timeline.

```json
{"bg":"paper","a":6.57,"b":8.5,"tr":"L","hd":"۲","person":"disc",
 "lines":[{"s":"t","w":[["من",6.57]]},
          {"s":"b","w":[["ملیکام",6.7]],"size":189},
          {"s":"m","w":[["مهندس",7.3],["نرم‌افزار",7.84,"r"]]}]}
```

| key | meaning |
|---|---|
| `bg` | `paper`, `black`, `red` |
| `tr` | how the scene enters: `L` sideways whip, `U` vertical whip, `circle` red wipe, `cut`, `fade`. Omit on the first |
| `hd` | page number in Persian digits; adds the header. Paper scenes only, counting up |
| `person` | `disc` (red circle behind, on paper), `free` (on black or red), `ring` (round window) |
| `ghost` | `["word", t]` huge faint word behind the person. Pair with `right:true` |
| `num` | `["۱", size, colour, left, top]` giant numeral beside the person, for "first", "five years" |
| `obj` / `dom` | one object instead of a person, see below |
| `opts` | options for the object; times in it are relative to the scene start |
| `lines` | text lines, top to bottom |
| `lines2`, `y2` | second text group at the same place; give the first group's lines `out` |
| `right` | right-align the text |
| `y` | top of the text, default 372. Keep it unless the scene has only text |
| `end` | closing card: no footer |

Line: `s` is `t` (thin, 66 px), `m` (bold, 76 px) or `b` (huge, 162 px); optional `size` px, `out` (time it leaves), `strike` (time a line crosses it out). Lines that are too wide shrink by themselves.
Word: `[text, time, style]`; style `r` = red, `m` = bold. Time is when the word is spoken. Never use `r` on a red background: it disappears.

## Objects

3D (`obj`): `aster` starburst (Claude, AI, closing card; `opts.dimAt` turns its light down) · `net` neural sphere (AI) · `knot` tangle (difficulty) · `lock` · `phone` Instagram profile · `bars` growth, analysis · `clock` time · `plane` paper plane (publish, send) · `bulbs` screen full of bulbs (ideas) · `hook` · `king` chess (strategy) · `web` browser and phone (site, app) · `cam` film camera (content) · `follow` button with cursor

Flat (`dom`): `code` editor (`opts.code` for the text) · `chat` question card (`opts.askAt`, `opts.dropAt` to let it fall) · `tiles` nine posts with three crossed out (mistakes) · `cap` caption being written · `todo` checklist

If no object fits a noun that matters, add one: `O` in `engine/obj.js` or `D` in `engine/main.js`. Each is a function returning `t => ...`, drawn purely from `t` (no clocks, no unseeded random), because frames render out of order in parallel. Match the material: black, off-white, one red. Edit the engine in the skill folder; copies in the work folder are overwritten.

## Rhythm

- One phrase per scene, 1 to 2.5 s; around 35-40 scenes a minute. Up to about 4 s only if the text changes midway.
- One huge word per scene, the one that carries the meaning. Small words go in `t` lines around it.
- Alternate backgrounds. Red is for emphasis, turns and numbers.
- Mostly `L` and `U`; `circle` for a few turning points; `cut` for a punch.
- Start on the speaker, and return to them every one or two object scenes.
- With a person, keep to about three lines: the head starts at y 785.
- End person scenes with the speech, then about 0.9 s of `{"bg":"black","tr":"U","y":470,"obj":"aster","end":true,"lines":[{"s":"b","size":150,"w":[["<handle>",t]]}]}`.
