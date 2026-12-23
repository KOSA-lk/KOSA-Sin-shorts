# KOSA Sin Shorts

[**Open Cartoon Studio**](https://kosa-lk.github.io/KOSA-Sin-shorts/) · [Download offline editor](https://github.com/KOSA-lk/KOSA-Sin-shorts/raw/refs/heads/main/index.html) · [Chat instructions](CHAT.md) · [Agent skill](SKILL.md)

සිංහල පිටපතක් සහ හඬ පටයක් ඇසුරෙන් 9:16 cartoon video එකක් සහ Unicode SRT ගොනුවක් සාදන්න. සාමාන්‍ය browser එකක Studio විවෘත කිරීමට වෙනත් software එකක් අවශ්‍ය නැහැ.

## Start in ChatGPT, Claude or Gemini

When a user asks to make a cartoon with this link, check available tools and follow [CHAT.md](https://raw.githubusercontent.com/KOSA-lk/KOSA-Sin-shorts/main/CHAT.md). Ask in Sinhala for the script and recorded voice together, skipping any provided inputs. If audio is unsupported, accept the script and direct the user to select the recording in Studio. Generate a shot list for this specific story. Render if the chat supports it, otherwise give a prefilled HTML file or a JSON plan for Studio. Never upload private projects to this repository.

Chat එකට මේ පේළි දෙක යවන්න.

> https://github.com/KOSA-lk/KOSA-Sin-shorts  
> මේ repo එකේ CHAT.md අනුව මගේ පිටපත සහ හඬ ඉල්ලගෙන cartoon එක හදන්න. Video render කරන්න බැරි නම් Studio එකට ගැළපෙන JSON plan එක දෙන්න.

Link එක කියවන්න බැරි chat එකකට Studio එකේ **Copy prompt** භාවිත කරන්න. Chat එකට ලැබෙන tools හා file permissions අනුව කළ හැකි දේ වෙනස් වේ. URL එකක් පමණක් software ස්ථාපනය කරන්නේ නැහැ.

## Browser workflow

1. Studio විවෘත කරන්න. නැත්නම් index.html එක බාගත කර Chrome එකෙන් විවෘත කරන්න.
2. පිටපත හෝ chat එකෙන් ලැබුණු JSON ඇතුළත් කරන්න. WAV හෝ MP3 හඬ පටය තෝරන්න.
3. Preview බලන්න. අවශ්‍ය නම් දර්ශන සහ at කාල සලකුණු සකස් කරන්න.
4. **Video හදන්න** ඔබා tab එක විවෘතව තබන්න. අවසානයේ video සහ SRT බාගන්න.

Studio uses a library of illustrated characters and actions. Plain scripts use keyword matching. A chat-authored plan gives better control. Without explicit shot times the editor estimates timing from the audio envelope and text length. Caption times within each shot are approximate. It uses browser recording at 1080×1920 targeting 30 fps. Actual frame rate depends on device speed. MP4 is preferred with WebM fallback. Check the result before sharing. Studio processes inputs locally. Files you separately send to a chat are subject to that service's policies.

## Files and permissions

Samantha (designed by Pushpananda Ekanayaka) and SL-Madhura (SARASOFT CREATIONS, Sahan Thanthiriwaththa) are bundled with redistribution permission confirmed by the repository owner. Their creators retain their rights. Noto Sans Sinhala is provided under [SIL OFL 1.1](OFL.txt). The same fonts are embedded in the offline editor. No system font installation is required.

For the original code-driven renderer, use [SKILL.md](SKILL.md) with Node 20+, npm and curl. Use a persistent installation, run node setup.cjs to check dependencies and keep projects outside this folder. The original workflow uses Three.js, Playwright and FFmpeg. [Pinned sources](sources.json) cover Three.js Skills, Watch, REA Video, Shot Director and Webapp Testing. The browser workflow is standalone. See [CHAT.md](CHAT.md) for Python packaging and automated browser export.
