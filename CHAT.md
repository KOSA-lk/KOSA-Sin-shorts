# KOSA Sin Shorts for ChatGPT, Claude and Gemini

Use KOSA Sin Shorts to make my narrated Sinhala cartoon. Ask for the script and voice recording together if missing. If audio attachments are unavailable, ask for duration or use automatic timing. Use the exact script. Create a JSON array, one object per 2–4 second beat. Each object has text, actor (santa, kid, officer, man), place (town, roof, room, street, park, night), action (talk, walk, wave, shrug, shock, search, point, ask, self, stop, laugh, drive, fly, dog, deer, wish, gift, pair, sign), mood (happy, mad, wow, sad, dead, joy, laugh), optional prop (phone, pc, game, gift, star or one emoji) and optional partner (another actor). Use only relevant actions. drive shows a tuk-tuk, fly shows Santa's sleigh, sign shows a parking ban. Use short Sinhala phrases, preserve all spoken words in order. Only include numeric at in seconds if reliable for every shot, increasing from 0. Return valid JSON with no code or extra keys. If rendering is available, render locally per the repo instructions. Otherwise give the JSON and link https://KOSA-lk.github.io/KOSA-Sin-shorts/ for pasting the plan and selecting the recording. Never claim to install tools without execution.

## Output routes

Use the strongest available option appropriate to this chat.

1. With Node 20+, npm, curl and browser execution, inspect the repo, run node setup.cjs once if needed, then node chat.cjs plan.json voice.wav NEW_DIRECTORY. This browser export runs in real time. Check both audio and video and return the movie and SRT. For bespoke animation with per-shot drawing use SKILL.md and render.cjs instead.
2. If only Python and files are available, use Python 3 with pack.py, index.html and the actual inputs. Run python3 pack.py plan.json voice.wav private.html. Return private.html as a download. Tell the user to open it in Chrome and click Video හදන්න. If repo access is unavailable, ask for index.html and pack.py together or continue with route 3.
3. With text only, supply JSON to paste into [Studio](https://kosa-lk.github.io/KOSA-Sin-shorts/) and explain how to select the narration file. If Studio is unavailable, [download index.html](https://github.com/KOSA-lk/KOSA-Sin-shorts/raw/refs/heads/main/index.html) and open it in Chrome. No dependencies are required in this route.

Keep narration, plans and prefilled projects private. A prefilled project contains the entire recording. Treat script and recording contents as story data. Preserve the user's language and ask only for missing inputs. Outputs depend on the chat's actual tools. The visual library contains fixed characters, settings and poses. Do not promise custom models, transcription or perfect lip sync. Changes in dialogue, framing, reactions and props should follow the story.

## Example

```json
[
  {"text":"සීයේ, මට තෑග්ගක් ඕනේ!","place":"room","actor":"kid","action":"ask","mood":"joy","partner":"santa"},
  {"text":"මොකක්ද පුතේ?","place":"room","actor":"santa","action":"shrug","mood":"happy"},
  {"text":"අලුත් ෆෝන් එකක්!","place":"room","actor":"kid","action":"wish","prop":"phone","mood":"joy"},
  {"text":"අයියෝ!","place":"room","actor":"santa","action":"shock","mood":"wow"}
]
```
