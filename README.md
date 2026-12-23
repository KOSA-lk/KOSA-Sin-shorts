# KOSA Sin shorts

සිංහල පිටපත සහ හඬ පටිගත කිරීම ඇසුරෙන් තත්පරයට රාමු 30ක 1080 × 1920 cartoon short එකක් සහ සිංහල SRT ගොනුවක් සාදන agent skill එකකි.

**Codex හෝ Antigravity chat එකට මේ පේළිය දෙන්න.**

> https://github.com/KOSA-lk/KOSA-Sin-shorts මේ skill එක භාවිත කරන්න. නැති tools පමණක් install කරලා මගේ script එකයි audio එකයි ඉල්ලගෙන සිංහල cartoon short එක හදන්න.

URL එක පමණක් දීමෙන් හැම chat එකකම installation එකක් ආරම්භ වෙන්නේ නැහැ. Agent එකට files, terminal සහ මුල් වතාවේ internet අවශ්‍යයි. පරිගණකයේ අවසර සීමා අනුව අනුමැතිය ඉල්ලිය හැකියි.

## Agent launch

When asked to use this repository, reuse an existing kosa-sin-shorts installation. Otherwise clone once into an available skills directory, for example on macOS or Linux with Git installed.

```sh
mkdir -p "$HOME/.agents/skills"
cd "$HOME/.agents/skills" || exit 1
if [ ! -d kosa-sin-shorts ]; then
  git clone https://github.com/KOSA-lk/KOSA-Sin-shorts.git kosa-sin-shorts || exit 1
fi
cd kosa-sin-shorts && node setup.cjs
```

Read [SKILL.md](SKILL.md) and continue in the same chat. The agent directs shots, writes animation code and checks timing. Setup alone prepares tools. The renderer takes an authored job, not raw prose. Tested on macOS Apple Silicon with Node 24 and Chrome. Requires Node 20+, npm and curl. Set KOSA_BROWSER for a custom Chrome executable.

## Tools and credits

The installed runtime uses Three.js, Playwright, FFmpeg and FFprobe. No Remotion account or API key is required. Setup consults existing skills and caches selected SKILL.md guides from [Three.js Skills](https://github.com/CloudAI-X/threejs-skills), [Watch](https://github.com/bradautomates/claude-video), [REA Video](https://github.com/JuneYaooo/rea-video), [Shot Director](https://github.com/AustinZ21/cinematic-skills) and [Webapp Testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing). See [pinned sources](sources.json). Upstream scripts and services are separate. Guides stay under their original terms.

Sinhala lettering adapts the tutorial-editor mappings. Keep licensed Samantha and SL-Madhura fonts local. Noto Sans Sinhala is the portable default when those files are absent. Keep all production files outside this repository.
