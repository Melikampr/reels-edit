---
name: reels-edit
description: Edit raw talking-head clips into a finished Instagram Reel (1080x1920) in a fixed house style - cream/black/red pages, Persian kinetic typography (RTL) synced to each word, speaker cut out of the background, 3D objects, whip transitions, music and sound effects. Use this whenever the user wants a talking video or several clips edited, joined, tightened, captioned or turned into a Reel/Short/Story, or says things like «ادیت کن», «این ویدیو رو مثل قبلی ادیت کن», «ریلز بساز», «سکوت‌ها رو حذف کن», «ویدیوها رو به هم وصل کن», «زیرنویس بذار», "same style as last time", even without naming this skill. Also use it to revise a video made with it.
---

# Reels edit

Turns raw clips of a person talking to camera into one Reel in one consistent style. Look at `assets/reference.jpg` first: it shows the pages without the speaker. Reply in the user's language.

`K` = this skill's folder, `PY` = `~/.cache/reels-edit/venv/bin/python`, `W` = `~/.cache/reels-edit/work/<short-name>` (one work folder per video; never work inside the user's footage folder).

## Rules

These come from real feedback on earlier versions, so check them before delivering.

- **Safe zone.** Instagram covers the edges. All text stays in x 65-1015, y 269-1248. Objects and the speaker may go lower. `preview.sh` audits this.
- **Speaker's distance.** Never larger than in the original footage. The engine caps `person.scale` at 1.
- **Natural colour.** No grading, black and white, or filters on the speaker. Removing the background is fine.
- **No frozen speaker.** No stills of the speaker anywhere: not as an end hold, during a transition, in a phone mock-up, or as a thumbnail. Use graphics there. The build must report `repeated 0 other images 0`.
- **Handle.** The user's own Instagram handle or site goes in the footer and on the last card. Ask for it if you do not know it; never invent one.
- **Old versions are untouchable.** Export under a new name; `build.sh` refuses to overwrite.
- **Order and content.** Clips are joined by recording time. Drop silence, repeated takes, false starts and off-script chatter.

## Workflow

1. **Set up:** `bash $K/scripts/setup.sh`. Quick when already installed. On a new machine it downloads several GB.

2. **Inspect:** `mkdir -p $W; $PY $K/scripts/inspect_sources.py $W clip1.MOV clip2.MOV ...`
   Sources become A, B, C... by recording time. It prints speech blocks with a time for each word. View `sheet_*.jpg`. Do not include exported edits or style samples from the folder as sources.
   Then edit `$W/project.json`:
   - `header`: two short labels for the paper pages, e.g. `["<name>","<topic>"]`
   - `handle`: the user's handle or site
   - `prop`: `laptop`, `phone`, `cup`, `book`, `bottle` or `tablet` if the speaker holds one, else `null`. Without it, a held object gets cut in half.
   - `prompt`: names and jargon likely in the video. Setting it and running inspect again improves the transcript.

3. **Cut:** write `$W/cuts.json` as `[["A",5.62,9.44], ...]`, leaving about 0.05 s around speech. Keep the best complete take of a repeated line, usually the last. Then `$PY $K/scripts/make_cuts.py $W` prints every word **on the output timeline**; use those times from here on.

4. **Correct the transcript.** Whisper mishears Persian, especially names (کلاد becomes کلاس or کلات). Fix from context, in the user's spoken register. Do not invent: list words you are unsure of in the final message, with timestamps.

5. **Write `$W/scenes.json`.** Read `references/scene-format.md`, and use `references/example/` as the model for rhythm. This is where the quality comes from.

6. **Generate** the two independent parts together:
   `$PY $K/scripts/audio.py $W & $PY $K/scripts/person.py $W & wait`
   The person layer takes about 5 minutes for a 70 s video with a prop, so run it in the background. It is reused unless cuts or person scenes change. Look at `person_check.jpg` for missing hands, holes in the prop, or leftover background.

7. **Preview:** `bash $K/scripts/preview.sh $W` (or with `t1,t2,...`). View `sheet.jpg`. Text changes need only this step; if scene times, transitions, objects or strikes change, run audio again; if person scenes change, run person again.

8. **Build:** `bash $K/scripts/build.sh $W "<user folder>/<name>.mp4"`. Use the next free version, e.g. `edit-final-v5.mp4`. View `final_sheet.jpg`.

9. **Report** briefly: file, length, what was cut, uncertain words. You can check frames and levels but cannot hear the result, so do not claim to have listened to it.

## Revisions

Reuse the same `W`, change only what was asked, and export a new version. If the user states a lasting preference, add it to the rules above.

## If something looks wrong

- `scene N shows the person where there is no footage`: a person scene runs past the end of speech. End it there and let the closing card, which has no person, follow.
- `NOTE scene N: no laptop found`: harmless if the prop is out of frame there; otherwise look at that scene in `person_check.jpg`.
- An odd recording date (a file re-saved by a messaging app) breaks the order: check the printed times against what is said, and ask only if it is still unclear.
