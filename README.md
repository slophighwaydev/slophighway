# Slophighway

Free, open-source Chrome extension that draws a **3D note highway** for guitar and bass on top of
the tabs at [songsterr.com](https://www.songsterr.com), synced to the site's own playback.

Notes fly in from the horizon onto a fretboard, in the style of Rocksmith, with string colors and
technique markers: bends, slides, hammer-ons / pull-offs, tapping, palm mutes, fret-hand mutes,
natural and pinch harmonics, vibrato, tremolo picking, accents and chord frames. The 3D renderer is
the `highway_3d` visualization from [Slopsmith](#credits).

> Not affiliated with, endorsed by or connected to Songsterr, Ubisoft or Rocksmith.

> [!IMPORTANT]
> **To install, download `slophighway-vX.Y.Z.zip` from the
> [Releases page](https://github.com/slophighwaydev/slophighway/releases/latest)**, under
> **Assets**. Don't use the green **Code → Download ZIP** button or the "Source code" links: those
> are the source files, which have to be built before Chrome can load them.

## Install

1. Go to the [latest release](https://github.com/slophighwaydev/slophighway/releases/latest) and,
   under **Assets**, download **`slophighway-vX.Y.Z.zip`**
   (currently [slophighway-v0.6.3.zip](https://github.com/slophighwaydev/slophighway/releases/download/v0.6.3/slophighway-v0.6.3.zip)).
2. Unzip it somewhere you'll keep it. Chrome loads the extension from that folder, so don't delete it.
3. Open `chrome://extensions` and turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the unzipped folder. It should contain `manifest.json` right
   at the top level, next to `inject.js` and `content.js`.
5. Open any tab on songsterr.com (refresh it if it was already open) and press Play.

Works in Chrome and other Chromium browsers (Edge, Brave, Opera, Vivaldi) on any OS.

**Updating:** download the new zip, replace the contents of the same folder, then click the reload
icon on the extension's card in `chrome://extensions` and refresh the Songsterr tab.

### Troubleshooting

| Problem | Fix |
| --- | --- |
| `Could not load javascript 'inject.js' for script` / `Could not load manifest` | You picked the source code (a folder like `slophighway-main/public`). Download `slophighway-vX.Y.Z.zip` from **Assets** on the Releases page instead and load that folder. |
| `Manifest file is missing or unreadable` | You selected a folder one level too high or too low. Pick the folder that directly contains `manifest.json`. |
| No highway on the page | Refresh the Songsterr tab after installing or updating. If the panel is collapsed, click **Show**. |
| Choppy or slow | Set the quality to **Performance**, or switch the view to **2D**. |

Still stuck? [Open an issue](https://github.com/slophighwaydev/slophighway/issues) with your
browser, OS and the song link.

## Features

**Highway**

- Synced to the site's player: play, pause, seek, speed changes and loops.
- Guitar and bass, any number of strings, with techniques, chords, sections and repeats.
- Light 2D view as an alternative, and as a fallback for machines without WebGL2.

**Tracks and tuning**

- Pick the arrangement from the dropdown, or press `1`–`9` to switch tracks on the fly
  (lead → rhythm → bass…). Switching is instant, without reloading the highway.
- A badge shows the track you're on and pops up when it changes.
- **E Std** converts any tuning (Drop D, Eb, Open G…) to E Standard frets. It may look odd, but it
  lets you play everything without retuning.
- Song title, artist and tuning in the top-right corner (with the original tuning when converted,
  and the capo).
- Follows you as you browse to other songs, no page reload needed.

**Layout**

- Dock the highway at the **top** or **bottom** of the page, or use a **floating** panel you can
  drag and resize. The site's controls stay reachable.
- **Clear** background mode: the page shows through the highway, and clicks pass through to it.
- **Full** (highway fills the window) and **Hide**.
- **Detach** opens the highway in its own window: put it on a second monitor or make it full screen
  (double-click). It has its own track picker, view, quality and E Std controls, and `Space` /
  `1`–`9` work there too. Close it to bring the highway back to the tab.
- Preferences are remembered.

**Performance**

- Quality presets: **High**, **Balanced** (default, 60 fps cap) and **Performance** (60 fps cap,
  lower resolution, no antialiasing). If it stutters, try Performance.

**Keyboard**

| Key | Action |
| --- | --- |
| `1`–`9` | Switch track |
| `Space` | Play / pause |
| Double-click (detached window) | Full screen |

## Roadmap

This is an early release; expect rough edges. Planned or being looked at, several of them
suggested by the [r/slopsmith community](https://www.reddit.com/r/slopsmith/comments/1wziqv4/):

- Better performance on mid-range machines.
- Better legibility on complex, fast songs, and a more accurate tab-to-highway conversion.
- Dual view: the highway and the regular tab notation side by side.
- Integration with the Slopsmith app as a plugin.

Bug reports and ideas are welcome in [Issues](https://github.com/slophighwaydev/slophighway/issues),
and pull requests too.

## What it does (and doesn't)

- Reads the tab data **your browser already loaded** for the page you're on, plus the player's
  position, and draws the highway. Audio is the site's own.
- It does **not** download, export or save tabs, does not bypass any paid feature, and does not send
  data anywhere. The only permission it asks for is `storage`, for your preferences.

## Build from source

Requires Node.js 18 or newer.

```bash
npm install
npm run build
```

Then load the `dist/` folder with **Load unpacked** as above. For development, `npm run dev`
rebuilds on every change in `src/`, `public/` or `vendor/`; reload the extension in
`chrome://extensions` and refresh the tab afterwards.

## How it works

1. `src/inject/main.ts` runs in the page and captures the track JSON the site fetches from its CDN,
   plus the app store's live clock (`services.playerRuntime.getPlayer('tab').getCursor()`, in ms), song timing
   (`part.current.progression` with per-beat `timestamps`, repeats already expanded) and current song.
2. `src/songsterr/rocksmith.ts` converts the tab's measures into a Rocksmith-like chart (seconds,
   string 0 = lowest string): repeats and alternate endings, ties, sustains, swing, grace notes,
   chords and technique flags. When the site's timing isn't available it computes the same
   timeline from tempo automations.
3. `src/overlay/host3d.ts` feeds that chart to the Slopsmith renderer every animation frame;
   `src/overlay/highway.ts` is the lightweight 2D view.

Converter accuracy was checked against the site's own note timestamps (Cowboys From Hell,
Eruption, Quebre as Correntes): at most 17 ms off, on a grace note, and exact elsewhere.

## Credits

- **[Slopsmith](https://github.com/JayMan8-1/slopsmith)**: the `highway_3d` renderer (AGPL-3.0).
  Shipped with a few build-time tweaks listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **[Three.js](https://threejs.org)** r170 (MIT).

## License

[GNU AGPL-3.0](LICENSE). Because the bundled Slopsmith renderer is AGPL-3.0, the whole extension is
distributed under the same license: you're free to use, study, change and share it, as long as
modified versions stay open under the AGPL too.
