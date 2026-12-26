# reels-edit

A [Claude Code](https://claude.com/claude-code) skill that turns raw talking-head clips into a finished Instagram Reel: silences and repeated takes removed, Persian typography synced to each word, background cut out, 3D objects, transitions, music and sound effects.

![Sample pages](assets/reference.jpg)

[راهنمای فارسی](#راهنمای-فارسی)

## Requirements

- macOS (Apple silicon recommended) and Claude Code
- Google Chrome
- `brew install ffmpeg node uv git`
- A few GB of free space: tools and models are downloaded on first use

## Install

```bash
git clone https://github.com/Melikampr/reels-edit ~/.claude/skills/reels-edit
```

Restart Claude Code. To update later: `git -C ~/.claude/skills/reels-edit pull`

## Use

Put your raw clips in a folder, open Claude Code there and ask, for example:

> Edit these videos with reels-edit. My handle is ... and the topic is ...

Mention it if you are holding a laptop, phone, book, cup, bottle or tablet, so that it stays in the picture. The typography is designed for Persian (right to left).

The scripts process your videos on your own computer. Claude sees the transcript and still frames while editing.

## راهنمای فارسی

اسکیل Claude Code برای تبدیل ویدیوهای خام صحبت‌کردن جلوی دوربین به یک ریلز آماده.

**پیش‌نیاز:** مک، Claude Code، Google Chrome، چند گیگ فضای خالی، و این دستور:

```bash
brew install ffmpeg node uv git
```

**نصب:** این دستور رو توی ترمینال بزن، بعد Claude Code رو ببند و دوباره باز کن:

```bash
git clone https://github.com/Melikampr/reels-edit ~/.claude/skills/reels-edit
```

**استفاده:** ویدیوهای خام رو بذار توی یک پوشه، Claude Code رو همون‌جا باز کن و بنویس:

> این ویدیوها رو با reels-edit ادیت کن. آیدی من ... و موضوع ویدیو ... است.

اگه لپ‌تاپ، گوشی، کتاب، لیوان، بطری یا تبلت دستته، بگو. رنگ‌ها و سبک رو هم می‌تونی از Claude بخوای توی خود اسکیل عوض کنه.

## License

[AGPL-3.0](LICENSE). Setup downloads third-party tools and models under their own licenses, including [RobustVideoMatting](https://github.com/PeterL1n/RobustVideoMatting) (GPL-3.0) and [Ultralytics](https://github.com/ultralytics/ultralytics) (AGPL-3.0). Check them before commercial use.
