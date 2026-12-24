<a href="https://kosa.lk/learn"><img src="kosa-academy.jpg" width="100%" alt="KOSA Academy — Create and edit with AI. Explore video courses in Sinhala"></a>

**[KOSA Academy පාඨමාලා බලන්න ↗](https://kosa.lk/learn)** · AI Agents සමඟ වීඩියෝ හදන හැටිත් Premiere Pro සහ After Effects වලින් edit කරන හැටිත් සිංහලෙන් ඉගෙනගන්න.

# KOSA Sin Shorts

**Studio 6.1** · හඬට ගැළපෙන කෙටි captions, video එක පුරා එකම අකුරු ප්‍රමාණය සහ අලුත් railway හා factory backgrounds.

[**Open Cartoon Studio**](https://kosa-lk.github.io/KOSA-Sin-shorts/) · [Download offline editor](https://github.com/KOSA-lk/KOSA-Sin-shorts/raw/refs/heads/main/index.html) · [Chat instructions](CHAT.md) · [Agent skill](SKILL.md)

සිංහල පිටපතක් සහ හඬ පටයක් ඇසුරෙන් 9:16 cartoon video එකක් සහ Unicode SRT ගොනුවක් සාදන්න. සාමාන්‍ය browser එකක Studio විවෘත කිරීමට වෙනත් software එකක් අවශ්‍ය නැහැ.

## සිංහල cartoons තුනක් බලමු

<table><tr>
<td width="33%" align="center" valign="top"><a href="https://kosa-lk.github.io/KOSA-Sin-shorts/watch.html#lamp"><img src="lamp.jpg" alt="පුදුම පහන" width="100%"><br><b>▶ පුදුම පහන</b></a><br>1:22</td>
<td width="33%" align="center" valign="top"><a href="https://kosa-lk.github.io/KOSA-Sin-shorts/watch.html#santa-lanka"><img src="santa-lanka.jpg" alt="නත්තල් සීයා ලංකාවට ආවොත්" width="100%"><br><b>▶ නත්තල් සීයා ලංකාවට ආවොත්</b></a><br>1:11</td>
<td width="33%" align="center" valign="top"><a href="https://kosa-lk.github.io/KOSA-Sin-shorts/watch.html#santa-order"><img src="santa-order.jpg" alt="Santa.lk" width="100%"><br><b>▶ Santa.lk</b></a><br>1:07</td>
</tr></table>

[Watch all three shorts](https://kosa-lk.github.io/KOSA-Sin-shorts/watch.html) · [KOSA Studio](https://kosa.lk/) · [Learn video editing in Sinhala](https://kosa.lk/learn)

## Studio 6 · KOSA stick characters

![Studio 6 character samples](characters.png)

අලුත් කතාවකට සුදු රවුම් මුහුණු, සිහින් අත්පා සහ කතාවට ගැළපෙන කොණ්ඩා මෝස්තර, ඇඳුම් සහ ශරීර හැඩ භාවිත කරන්න. එක් එක් චරිතය cast යටතේ එක වතාවක් හදලා shots වල who මඟින් යොදන්න. KOSA demo එකෙන් අලුත් style එක බලන්න. [Character guide](ART.md) · [Sample plan](kite.json)

Use Studio 6 cast and who with the stick rig for new people. No headwear by default. Plain scripts recognize a limited set of roles. Use chat-authored plans for custom designs.

Claude, ChatGPT හෝ Gemini එකෙන් කතාවකට plan එක හදද්දී [CHAT.md](CHAT.md) සහ [ART.md](ART.md) අනුව built-in KOSA character rigs, Samantha captions, SL-Madhura details සහ Cinematic camera භාවිත කරන්න. Studio එකේ **KOSA demo** එකෙන් [සරුංගල් කතාව](kite.json) බලන්න. Chat එකේ render කරන්න බැරි නම් plan.json එක **Open plan** හරහා දාලා ඒ කතාවේ recording එක තෝරන්න. කලින් editor එකක් download කළා නම් අලුත් index.html එක ගන්න.

**Studio 6 renderer required.** Read CHAT.md and ART.md before authoring. Use the built-in human rig nodes and official renderer. Keep characters in the same visual style across stories. Create story-specific sets, clothes, accessories and action. Never recreate this editor in another framework.


AI chat එකකට මේ repo එක භාවිත කරන්න කිව්වම [CHAT.md](CHAT.md) සහ [ART.md](ART.md) කියවලා අලුත් script එකට අවශ්‍ය characters, costumes, locations, props සහ keyframes වෙනම design කරන්න. Script සහ audio එක පමණක් ඉල්ලන්න. කලින් කතාවේ cast එක නැවත භාවිත කරන්න එපා.

**AI + Studio** · Chat එකෙන් ලැබෙන custom plan.json එක Open plan හරහා දාලා ඒකට අදාළ හඬ තෝරන්න. Audio එක analyze කරලා scene cuts, caption timing සහ action cues ගළපනවා. අලුත් චරිතයක් සහ මුහුදු පතුලේ animation එකක් බලන්න Sea demo ඔබන්න. [උදාහරණ JSON එක](reef.json) ද බලන්න.

**Studio එක පමණක්** · Script සහ voice file එකෙන් auto draft එකක් හැදෙනවා. මේක local drawing rules, වචන සහ audio pauses භාවිත කරන නිසා අලුත් සෑම චරිතයක්ම හඳුනාගන්න බැහැ. ඔබටම විශේෂිත design එකක් සඳහා AI chat එකෙන් custom layers සහිත plan එකක් ලබාගන්න. Voice map file එකෙන් timing, pauses සහ speech match count බලන්න. No API key or remote rendering service is built in.

**Local execution** · node chat.cjs SCRIPT_OR_JSON AUDIO NEW_FOLDER --plan-only creates a timed plan, voice map and SRT. Omit --plan-only to render. See [audio options](CHAT.md#local-audio-options). Python-only chats can run voice.py on PCM WAV without packages. Speech recognition needs a compatible local multilingual model. Unmatched timings are estimates.

## Cinematic & Voice Sync

ChatGPT, Claude හෝ Gemini chat එකට මේ prompt එක දෙන්න.

> https://github.com/KOSA-lk/KOSA-Sin-shorts  
> Studio 6.1 official renderer, fixed-size 1–2 word voice captions, detailed layered locations, KOSA stick rig, cast සහ who, Samantha captions සහ SL-Madhura details භාවිත කරන්න. වෙනම HTML එකක් හදන්න එපා. CHAT.md සහ ART.md අනුව අලුත් short එකටම characters, backgrounds සහ animation keyframes අලුතින් design කරලා custom plan එක automatically හදන්න. Sinhala + English mix එකෙන් reply කරන්න. Script එකයි voice file එකයි ඉල්ලන්න. මගේ voice එක අහලා scene cuts, action cues සහ reactions time කරන්න. MP4 බැරි නම් Studio 6 plan.json දෙන්න.

**අලුත් video එකකට** New video ඔබලා අලුත් script හෝ Open plan එකෙන් JSON එක දාන්න. Voice recording තෝරලා Cinematic mode එකෙන් Preview බලන්න. Chat එකේම ඉන්නවා නම් “New video එකක් හදමු. කලින් style එක තියාගෙන අලුත් script එකයි voice එකයි ඉල්ලන්න” කියන්න.

**Timing හදන්න** Voice sync විවෘත කරන්න. Matching SRT තියෙනවා නම් Import SRT ඔබන්න. Shot එක තෝරලා waveform එක click කරන්න. Set start තෝරන්නේ camera cut එකට. Set action තෝරන්නේ character එකේ reaction එක හෝ prop reveal එකට. මේ controls caption text වෙනස් කරන්නේ නැහැ. Precise captions සඳහා SRT හෝ project cues වෙනස් කරන්න. Auto sync හඬේ ශබ්ද මට්ටම සහ pauses භාවිත කරන estimate එකක්. Browser එක වචන හඳුනාගන්නේ නැහැ.

**ඒ video එකම ආයෙත් හදන්න** Export කරලා video, SRT සහ Save plan ගොනුව download කරන්න. Original audio වෙනම තබන්න. පසුව Open plan දාලා ඒ audio එකම තෝරන්න. JSON එකේ හඬ ගබඩා වෙන්නේ නැහැ. Input වෙනස් කරන්න කලින් downloads save කරන්න. අලුත් narration එකකට පරණ times යොදා නොගන්න.

The calibrated holiday sequence is recognized from the matching full Sinhala script in plain text. It uses 35 staged shots. New stories can use original vector rigs with nested parts, layered scenery and camera keyframes. The Studio camera menu controls general shots. Staged takes have their own camera paths.

## Start in ChatGPT, Claude or Gemini

When a user asks to make a cartoon with this link, check available tools and follow [CHAT.md](https://raw.githubusercontent.com/KOSA-lk/KOSA-Sin-shorts/main/CHAT.md). Reply in conversational Sinhala with familiar English editing terms. Ask in Sinhala for the script and recorded voice together, skipping any provided inputs. If audio is unsupported, accept the script and direct the user to select the recording in Studio. Generate a shot list for this specific story. Render if the chat supports it, otherwise give a prefilled HTML file or a JSON plan for Studio. Never upload private projects to this repository.

Chat එකට මේ පේළි දෙක යවන්න.

> https://github.com/KOSA-lk/KOSA-Sin-shorts  
> මේ repo එකේ CHAT.md අනුව මගේ පිටපත සහ හඬ ඉල්ලගෙන cartoon එක හදන්න. Video render කරන්න බැරි නම් Studio එකට ගැළපෙන JSON plan එක දෙන්න.

Link එක කියවන්න බැරි chat එකකට Studio එකේ **Copy prompt** භාවිත කරන්න. Chat එකට ලැබෙන tools හා file permissions අනුව කළ හැකි දේ වෙනස් වේ. URL එකක් පමණක් software ස්ථාපනය කරන්නේ නැහැ.

## Browser workflow

1. Studio විවෘත කරන්න. නැත්නම් index.html එක බාගත කර Chrome එකෙන් විවෘත කරන්න.
2. පිටපත හෝ chat එකෙන් ලැබුණු JSON ඇතුළත් කරන්න. WAV හෝ MP3 හඬ පටය තෝරන්න.
3. Preview බලන්න. අවශ්‍ය නම් දර්ශන සහ at කාල සලකුණු සකස් කරන්න.
4. **Video හදන්න** ඔබා tab එක විවෘතව තබන්න. අවසානයේ video සහ SRT බාගන්න.

Studio supports custom layered art, automatic drafts and legacy projects. Plain scripts use keyword matching. A chat-authored plan gives better control. Without explicit shot times the editor estimates timing from the audio envelope and text length. Caption times within each shot are approximate. It uses browser recording at 1080×1920 targeting 30 fps. Actual frame rate depends on device speed. MP4 is preferred with WebM fallback. Check the result before sharing. Studio processes inputs locally. Files you separately send to a chat are subject to that service's policies.

## Files and permissions

For the original code-driven renderer, use [SKILL.md](SKILL.md) with Node 20+, npm and curl. Use a persistent installation, run node setup.cjs to check dependencies and keep projects outside this folder. The original workflow uses Three.js, Playwright and FFmpeg. [Pinned sources](sources.json) cover Three.js Skills, Watch, REA Video, Shot Director and Webapp Testing. The browser workflow is standalone. See [CHAT.md](CHAT.md) for Python packaging and automated browser export.
