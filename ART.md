# Original artwork for Studio 6

## Studio 6.1

Use Studio 6.1 index.html. Keep one fixed Samantha size throughout, dark rounded stroke, ivory and gold emphasis. Supply verbatim spoken text. Studio splits it into 1–2 word captions. Prefer word anchors from narration or matching SRT. Keep each shot long enough for the action. Never resize captions, split Sinhala words or bake subtitles into artwork. Use a detailed location in every shot including explanations. For rail scenes start with {"set":"railway","depth":0.35}, for industrial interiors use {"set":"factory","depth":0.35}. Add a separate middle plane with story-specific props, contact shadows under subjects and a near edge element at depth 1.15. For other places author equivalent custom layers with atmospheric distance, directional light, surface texture and subtle parallax. Keep the caption band clear. Avoid empty gradients, concentric circles and floating diagram parts. On a limited chat budget reuse named assets and return compact JSON for Studio.


Use this contract to draw any new subject, including ones absent from the default cast. The AI reading the script is the artist and director. Design an original style sheet for the current story before writing the plan. Never ask the user to choose from a fixed menu. Write valid UTF-8 JSON. No executable code, network URLs, raw HTML or external assets in a project.

## Studio 6 character design

Use the built-in **stick** rig for people in new stories. White round faces, fine dark curved limbs, tiny hands and feet, simple shaded capsule bodies and graphic expressions define the style. Choose hair, build, clothing and colors for each role and age. No caps, bandanas, eye patches, pirate styling or nautical scenery by default. Include headwear only if the story calls for it. Keep the same identity across shots. Change wardrobe for a story reason with a shot override. No prior clip is required.

Define every person once under the root cast key. In each shot's layers reference that person with who. Example below. Use [kite.json](kite.json) as a working structural example. Author original scenery and props.

~~~json
{"cast":{"nilu":{"body":"short","hair":"bob","hairColor":"#813e2b","outfit":"school","coat":"#fffdf2"}},"shots":[{"text":"නිලූ පුදුම වුණා!","cue":"පුදුම","layers":[{"set":"street","depth":0.35},{"who":"nilu","x":350,"y":490,"beforeMood":"happy","mood":"wow","pose":"shock"}]}]}
~~~

- body options with head center to ground in art units at scale 1 are short 310, regular 405, tall 485, round 378, broad 437 and slim 415. For shared ground align each y to ground minus scale times height. Head radius is 106, allow 155 above it for hair.
- hair options are sweep, spike, curl, shag, bob, bun, tuft, grey and bald. hairColor is a CSS color. Optional glasses and moustache are booleans.
- outfit options are plain, stripes, apron, sari, school, uniform, sport and jacket. coat and trim are CSS colors. Use parts for new costume details and props. To change only clothes use a layer such as {"who":"nilu","outfit":"sport","coat":"#138085","x":330,"y":490}.
- Facial choices include happy, joy, laugh, wow, mad, sad, stern, nervous, dizzy and dead. Poses include walk, wave, stop, shrug, shock, ask, point, search, self, hips and drive. Set beforePose and beforeMood for anticipation. look ranges from -1 to 1 and tilt is degrees. talk true drives the mouth with audio level. Use it only for an on-screen speaker. Older explicit Studio 5 rigs remain supported in saved plans.

## KOSA Studio 6 • default for Claude, ChatGPT, Gemini and local agents

Preserve KOSA's illustrated look on every new short. Use the repository's **current index.html** with embedded Samantha and SL-Madhura, either through Studio, chat.cjs or pack.py. A custom HTML recreation, system Sinhala fonts or a separate renderer will lose the style. Use a different style only on explicit request. If execution or access is limited, deliver Studio 6 plan.json and the [editor link](https://kosa-lk.github.io/KOSA-Sin-shorts/). Ask for CHAT.md and ART.md if inaccessible. Do not claim a render or audio analysis you could not perform.

Read ART.md and [kite.json](kite.json) first. Start with {"font":"Samantha","style":"cinema","cast":{},"assets":{},"shots":[]}. Use cast and who for the shared stick character model. Draw new animals and objects with matching dark outlines, highlights and dimensional shading. Use original story settings with far, mid and foreground depth, motivated light, ground contact, atmosphere and a moving camera. Vary framing with action. Reserve y 850–990 for captions. Never bake captions into artwork.

Keep the original recording at 1×. Match text to speech in order. For each shot use an exact spoken cue word, sync hit on moving objects and camera, and beforePose / pose and beforeMood / mood on the reacting rig. Set talk true only for the on-screen speaker, never for a silent listener. Check anticipation, impact, pause and follow-through. Set absolute seconds only from verified timing. Without reliable timing omit at and hit for Studio audio fitting. Check every shot and the final syllable before delivery.

## Built-in layers

* Use who to reference cast members, or rig set to "stick" for inline models.
* {"set":"street","depth":0.35} supplies a night street. Other values are night (sky), roof and workshop (Christmas only). For other locations author layered environments using shapes. Depth applies on top-level layers. Use view.sync set to "hit" for a camera move whose middle key lands at the action.
* {"label":"හරි!","x":355,"y":260,"size":51,"width":260} draws SL-Madhura detail text with an outline. Use a short label for a prop only. Studio produces Samantha captions separately.

## Scene graph

The root is {"cast":{...},"assets":{...},"shots":[...]}. The example [reef.json](reef.json) is a complete animation with a new creature, helmet, articulated arms, bubbles, pearl and ocean floor. Learn the representation from it. Design different assets, scenery and events for the actual request.

* Use 720 by 1280 art coordinates, origin top left. Output is 1080 by 1920. Keep faces in the central 580 by 720 area, with a caption band around y 925. Allow room for camera motion. Keep x 70–645 for essential action.
* Each asset is a named array of drawing nodes in back-to-front order. Build separate named locations, actors, foregrounds and props. Reuse the same base model in a story. For performance changes reuse the character's parts in another pose group. Avoid cyclic references. Use fewer than 3500 expanded nodes per shot and 15 nesting levels.
* Each shot requires exact spoken text in text and a nonempty layers array. Include actor and place as descriptive names, action as a specific verb, cue as the exact spoken word or phrase, and sky as a color. Use silent true to close mouths in non-dialogue shots. Optional sfx may be false, gift for a chime, shock for a hit, walk for steps, drive for a horn. Include no at or hit if timing is unmeasured. If known, at is absolute start in seconds, the first 0. Optional hit is absolute impact time inside the shot. End comes from the next shot or voice duration. For exact captions add a root cues array of [start,end,text,emphasisBoolean] in global seconds, increasing without overlap.
* A node uses one of oval [cx,cy,rx,ry], box [left,top,width,height,cornerRadius], d as SVG path data, use as the name of an asset, or parts as a nested node array. Invent silhouettes with M, L, C, Q, Z. Use fill and optional line width and stroke. Fill may be a hex color or vertical gradient [topY,bottomY,topColor,bottomColor]. Optional glow in pixels.
* Transform a node around its local origin with x, y, s (uniform scale), sx, sy, r in degrees, alpha. Each accepts a number or array of equally spaced numeric keyframes. Put a pivot at a real joint. Translate parts relative to that joint. Animate upper/lower limbs, hands meeting props, expression and weight transfer. Draw eyes in a group with blink true. Put the mouth at its own origin with voice true for sound-responsive opening. Give only the speaker this flag.
* Use sync "hit" on nodes whose middle key must land on the spoken cue. Example y [600,635,370,610,600] crouches then reaches its peak at the impact then settles. Without sync, time spans the shot. Optional window [0.2,0.9] limits visibility and stretches keys across that interval. For ambient movement, loop [frequencyHz,phaseRadians] with bob (vertical px), drift (horizontal px), swing (degrees).
* Top-level layers may set depth from 0.15 (far) to 1.3 (near). Each shot can set view {"x":[360,411],"y":[640,510],"zoom":[1,1.23]} for a camera move in Cinematic mode. Cover margins. One main camera movement per shot. Gentle mode keeps a neutral framing.
* Direction, lighting and scale should reflect the story. Deliver a new location with at least three distinct depth planes where appropriate. Change action at spoken beats. Cover cause, action, reaction and outcome. Hold on pauses. No placeholder shapes in lieu of a named object. Never show a generic greeting when the story calls for a specific interaction.

## Timing and validation

For an existing local model, use align.py on the authored JSON and narration, then load its result. anchors contains [wordIndex,start,end,confidence] for aligned words. Word indexes are zero-based over whitespace-separated spoken words excluding punctuation-only tokens. Use CHAT.md for automatic runs. Inspect plan.json for hit timing and voice-map.json for unmatched words. Inspect each scene on entry, impact and exit. Check narration and captions at the start, halfway through and end. For re-recording, remove stale at, hit, end, duration, analysis, recognition, anchors and cues fields and repeat timing. Do not carry over old actors to a new story unless requested.
