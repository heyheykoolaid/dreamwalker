# dream walker

A first-person walking game made from dreams, built to look and feel like a PS1-era game. Each place is one dream. They're joined by doors, a clock, a lift, a gumball machine and a library of candles.

Find the ten keys. Each one sends you back to the start, and every place is a little older for it. With all ten, the bank vault opens.

## Play

Open `index.html` in a desktop browser. It's one self-contained file with no downloads or server.

| Key | Action |
|---|---|
| Mouse | Look |
| W A S D | Walk |
| Shift | Run |
| E | Use, take, open |
| F | Strike the lighter |
| Esc | Pause, save, load, level select |

## Build

The game is plain WebGL with no engine. `build.py` stitches `src/base.html` and the world files in `src/` into `index.html`:

```
python3 build.py
```

## Windows app

`desktop/` wraps `index.html` in Electron as a portable `.exe`:

```
cp index.html desktop/
cd desktop
npm install
npx electron-builder --win portable --x64
```
