# Paintball 3D · V2.5 field item

The paint grenade, locator, liquid spray and surface splatters use original procedural meshes and the project's existing shaders. The short pop was produced with OpenAI Sound for this game. [Audio mix](Tools/Audio/mix_v25.py) combines it with the project's existing impact and rubber sounds to render burst1.ogg. Original continuation data is kept out of the game and source archive.

The accompanying Classroom Center thumbnail was created with OpenAI ImageGen from the supplied Paintball 3D menu artwork. The 240 × 190 PNG is a separate storefront image and does not replace the in-game menu.

---

# Paintball 3D · V2.4 match audio

**Rush** and **Pursuit** are original instrumental tracks made for this game with OpenAI Sound. Two teammate performances and one sports commentator performance were made with the same tool using original English dialogue. The game uses 44 edited takes from these sessions. [Audio preparation](Tools/Audio/mix_v24.py) trims and levels the clips and encodes the Ogg Vorbis exports. The source WAVs are kept with the project. The WebGL player distributes the edited audio only.

The original **Drive** track and the previous menu, venue, marker and interface recordings remain in use. See the original credits below.

---

# Paintball 3D · V2.2 additions

The instrumental match loop **Drive** was created for this game using OpenAI Sound. The original stereo session lasts 80 seconds. [Audio preparation](Tools/Audio/mix_v22.py) matches its two-bar overlap and exports the trimmed 76-second loop as drive.ogg. The menu cues are four 125 ms edits from the project's own V2.1 Sound recording. All gameplay hit, marker and Snap assets retain their previous provenance. The full audio sources are kept in Tools/Audio. Private continuation files are excluded from the WebGL packages and source backup.

The new falling and sliding poses, surface fade controls and trajectory treatment were authored for this local project. They reuse its existing athlete, equipment geometry and arena. [Movement notes](Tools/Models/V22.md) include rig and rendering checks.

---

# Paintball 3D · V2.1 additions

The original asset sources, CC0 recording links, third-party license texts and V2 sound sources are recorded below.

- The five competition marker assemblies, finishes and animation controls use original local model code and meshes. [Model notes](Tools/Models/V21.md) cover the Blender outputs and runtime material controls.
- Four short tactile interface gestures were generated for this project using OpenAI Sound and edited from a dedicated studio Foley take. They contain no game samples. The menu's original Floodlights and Fast Lane arrangements use revised Web Audio equalization, gain, crowd balance and transitions. The recording of the prior in-match music stays unchanged.
- OpenAI Sound provided a new English sports commentary session for Double Tag, Triple Tag, On a Streak and Great Run using a catalog voice. The audio contains original game lines. These and the interface clips were trimmed, faded and encoded for local playback. Model state and continuation data are absent from the game and source ZIPs.
- [Audio authoring](Tools/Audio/mix_v21.py) uses the original CC0 pressure sounds and V2 material recordings to create two separate firing variants for each additional model. Starter retains the existing pair. Snap1 remains a gameplay recording. Menu sounds are separate files and run on a separate channel.

---

# Paintball 3D asset register

This register covers the Circuit Park project files and their source materials. Runtime paths below start at `Assets/Paintball/Resources/`. Relative links refer to the source project. If reading this document in a WebGL build's `Licenses/` folder, look beside this file for the three OFL texts. Source scripts, intermediate exports, downloaded originals and license texts are in `Tools/` outside Unity's asset tree. Check the actual WebGL distribution against the release checklist below before publication.

## Audio recordings

The 15 linked Freesound pages each declare **Creative Commons Zero**. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) permits copying, adaptation and commercial distribution without mandatory attribution. The creator links are retained for credit and audit. The declaration applies to the rights each contributor controls. It does not guarantee clearance of unrelated rights.

The numeric ID in each link identifies the corresponding `Tools/Audio/<id>.mp3`. [trim.py](Tools/Audio/trim.py) uses Python SoundFile and NumPy to cut the source, normalize peak amplitude to 0.93, fade the edges and write WAVs. Each `Audio/<key>.wav` is mono except the stereo crowd bed. Times below are source start and actual WAV duration in seconds, rounded to milliseconds. The two marker recordings end before the script's one-second cut limit.

| Runtime key | Freesound recording | Contributor | Start / length in seconds | License |
|---|---|---|---|---|
| `shot1` | [98189 · paintball_shoot1.wav](https://freesound.org/people/fabianofa/sounds/98189/) | fabianofa | 0.002 / 0.467 | CC0 |
| `shot2` | [98190 · paintball_shoot2.wav](https://freesound.org/people/fabianofa/sounds/98190/) | fabianofa | 0.002 / 0.467 | CC0 |
| `crowd` | [264377 · small crowd cheering](https://freesound.org/people/HowardV/sounds/264377/) | HowardV | 1.000 / 20.000 | CC0 |
| `cheer1` | [397434 · Crowd Cheer](https://freesound.org/people/FoolBoyMedia/sounds/397434/) | FoolBoyMedia | 11.000 / 3.700 | CC0 |
| `impact1` | [495118 · Wet Splat 1.mp3](https://freesound.org/people/nebulasnails/sounds/495118/) | nebulasnails | 0.061 / 0.340 | CC0 |
| `impact2` | [521957 · Wet Impact](https://freesound.org/people/Kastenfrosch/sounds/521957/) | Kastenfrosch | 0.246 / 0.330 | CC0 |
| `impact3` | [521958 · Wet Impact (2)](https://freesound.org/people/Kastenfrosch/sounds/521958/) | Kastenfrosch | 0.653 / 0.390 | CC0 |
| `step1` | [421129 · Footstep_Grass_3.wav](https://freesound.org/people/GiocoSound/sounds/421129/) | GiocoSound | 0.016 / 0.440 | CC0 |
| `step2` | [421131 · Footstep_Grass_1.wav](https://freesound.org/people/GiocoSound/sounds/421131/) | GiocoSound | 0.016 / 0.440 | CC0 |
| `step3` | [421135 · Footstep_Grass_5.wav](https://freesound.org/people/GiocoSound/sounds/421135/) | GiocoSound | 0.016 / 0.440 | CC0 |
| `pour1` | [628993 · Marbles_Bag.wav](https://freesound.org/people/KaleidacousticsAudio/sounds/628993/) | KaleidacousticsAudio | 18.240 / 0.890 | CC0 |
| `snap1`, `snap2` | [623854 · plastic tube lid pop snap](https://freesound.org/people/rifualk/sounds/623854/) | rifualk | 0.426 / 0.340 and 2.764 / 0.360 | CC0 |
| `whistle1` | [568995 · metal whistle.wav](https://freesound.org/people/strongbot/sounds/568995/) | strongbot | 0.740 / 0.800 | CC0 |
| `rubber1` | [880540 · Slap_Rubber 6_Raw](https://freesound.org/people/CAT-FOX_ALEX/sounds/880540/) | CAT-FOX_ALEX | 0.078 / 0.300 | CC0 |
| `slide1`, `fabric1` | [163164 · heavy cloth rustle.wav](https://freesound.org/people/jacobzeier/sounds/163164/) | jacobzeier | 0.030 / 1.040 and 0.021 / 0.220 | CC0 |

The initial audio set contains 17 WAVs. The marbles and plastic lids stand in for equipment handling. `Sound.cs` routes empty and reload cues to the snap family and air to the rubber family. A sound file's presence does not establish that a particular game event triggers it.

**Source caveat.** The contributor for [163164](https://freesound.org/people/jacobzeier/sounds/163164/) describes modifying an earlier CC0 recording without identifying the original. The linked derivative is labeled CC0. Its upstream recording could not be independently identified. For a release requiring complete upstream traceability, obtain that source or replace both `slide1` and `fabric1`.

**Music and voices.** `Audio/theme.wav` is an original 48-second instrumental lobby cue generated with OpenAI Sound on 2026-12-28 from a text brief for this project. No third-party musical recording, reference melody or voice sample was used. The source WAV and its continuation data stay in Tools/Audio. The [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/) assign output rights to the user to the extent permitted by law. Output may be non-exclusive. Check account terms and distribution requirements before commercial release. The ten English field captain clips (left, right, cover, moving, loading, last, nice, push, middle, out) were generated as a single original 20.4-second take using OpenAI Sound with a catalog voice and the supplied English sports script. Each excerpt was checked for words and cut into a separate mono WAV at 48 kHz. No user voice sample or cloned voice was used. The same output terms and commercial review caveat apply.

## Environment and artwork

| Asset or set | Origin and treatment | License or use |
|---|---|---|
| `Arena/Atmosphere.jpg` | [Kloppenheim 06 (Pure Sky)](https://polyhaven.com/a/kloppenheim_06_puresky), Greg Zaal, sky edits by Jarod Guest. [8K tonemapped JPG](https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/kloppenheim_06_puresky.jpg), 8192 × 4096 input. The shader remaps the horizon, adjusts color and adds a sun. | [Poly Haven CC0](https://polyhaven.com/license), commercial use permitted. The license covers the asset, not Poly Haven's site branding. |
| `Arena/Fibre*.jpg`, `Arena/Shell*.jpg`, `Boards.png`, `Pennant.png` | Project-created turf, vinyl, seams, paint, packed surface data, signage and event mark. [Source generator](Tools/Arena/materials.py). | Original project materials. Raster text uses Lato Bold as described below. |
| `Arena/Visor.png`, `Arena/Splash.png` | Original HUD gasket and paint overlay computed by [lens.py](Tools/Arena/lens.py). | Project artwork. |
| Bunkers, bleachers, spectators, light masts, nets, flags, trees and turf fibres | Runtime geometry and motion in [Arena.cs](Assets/Paintball/Arena.cs) and the shaders in `Resources/Arena`. The foliage atlas comes from [canopy.py](Tools/Arena/canopy.py). | Project geometry and shaders, with Unity shader dependencies below. |
| `Kit/Rig.bytes`, `Kit/RigLite.bytes` | Original Harrow player, mask, clothing, gloves, marker, hopper, pod and tank from the [Blender generator](Tools/Models/Harrow.py). Working files include `Harrow.blend` and `Harrow.fbx`. The Unity runtime reads the packed meshes. | Original project models. No external model or motion pack identified. |
| `Kit/Circuit.png`, `CircuitDetail.png`, `RaceDigits.png`, `Race.shader` | [Finish.py](Tools/Models/Finish.py) generates woven, coated and brushed surfaces, visor graphics and custom jersey digits. The shader and `Kit.cs` apply team and equipment tints. | Original project artwork. Jersey digits are drawn from custom segments. |
| Main-menu reference and two X posts | User-provided direction for hierarchy, color, equipment and environment. | The menu uses live meshes. No source screenshot, video frame or soundtrack from these references was found in the runtime asset set. Reference access does not grant redistribution rights. |

The source JPG's SHA-256 digest is `4084ddd6c57d76e05ac7de9f563077aabd77d07f6b03593d0930a3fc515494b4`.

## Typography

The embedded TTF name tables and the three supplied license texts identify [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). This permits bundling the fonts with commercial software while preserving copyright and license notices. The font files must remain under the OFL and may not be sold on their own. Respect reserved names when distributing modified versions.

| Included file in `Type/` | Version and credit | License text in the project |
|---|---|---|
| [Barlow-SemiBold.ttf](https://github.com/google/fonts/tree/main/ofl/barlow) | 1.408, © 2017 The Barlow Project Authors | [barlow-OFL.txt](Tools/Licenses/barlow-OFL.txt) |
| [BarlowCondensed-Bold.ttf](https://github.com/google/fonts/tree/main/ofl/barlowcondensed) | 1.408, © 2017 The Barlow Project Authors | [barlowcondensed-OFL.txt](Tools/Licenses/barlowcondensed-OFL.txt) |
| [RacingSansOne-Regular.ttf](https://github.com/google/fonts/tree/main/ofl/racingsansone) | 1.001, © 2012 Pablo Impallari and Rodrigo Fuenzalida. Reserved font name Racing Sans. | [racingsansone-OFL.txt](Tools/Licenses/racingsansone-OFL.txt) |

[Łukasz Dziedzic's Lato Bold](https://github.com/google/fonts/tree/main/ofl/lato) is a local rasterization input at `C:/Windows/Fonts/Lato-Bold.ttf`. Only rendered signage and vinyl lettering enter the artwork. See [OFL FAQ 1.1](https://openfontlicense.org/ofl-faq/) for graphic works. The web template requests Arial or the browser's available sans-serif font through CSS without bundling an Arial file.

## Engine, shaders and authoring tools

- **Unity 6000.0.48f1.** This project uses the installed Unity Editor and WebGL player under the applicable [Unity Editor Software Terms](https://unity.com/legal/editor-terms-of-service/software). The owner must check their Unity subscription eligibility and distribution terms independently. Neither a paid license nor commercial eligibility is assumed.
- **URP 17.0.4.** [manifest.json](Packages/manifest.json) and [packages-lock.json](Packages/packages-lock.json) pin the project packages. The universal, core and universal-config rendering packages each identify © 2020 Unity Technologies ApS and the [Unity Companion License](https://unity.com/legal/licenses/unity-companion-license). Their use depends on a valid Unity arrangement. Keep the applicable copyright, license and third-party notices with the distribution. The installed URP package's `Third Party Notices.md` includes NVIDIA FXAA3_11.hlsl, © 2014–2015 NVIDIA Corporation, with a binary redistribution notice and disclaimer.
- **Template assets.** `Production.Prepare` copies the project's Unity URP template renderer and pipeline settings to `Forward.asset` and `Tournament.asset` and generates `PBBase.mat` with URP Lit. Template and engine assets remain subject to their own terms. Other pre-existing packages, including Ads, Analytics and Purchasing, appear in the manifest. Their presence is not evidence that an online service has been configured. Check included runtime dependencies and service terms before any commercial release.
- **Blender 5.3.** Blender is an authoring tool. [Blender's licensing FAQ](https://www.blender.org/support/faq/) distinguishes original creative output from application code and Python API scripts. The game uses exported mesh data. It does not need Blender at runtime. Review GPL requirements separately if distributing Blender or publishing the `bpy` scripts. This register does not assign a new license to any source file.
- **Build helpers.** NumPy, Pillow and SoundFile are authoring dependencies. The WebGL player consumes their generated assets. No generative model weights, MCP server, external animation library or downloaded asset-store pack was found under `Assets/Paintball`.

## Release checks

1. Verify that both distributions contain all three complete OFL texts. After a successful WebGL build, `Production.Build` copies the text files from `Tools/Licenses` and this register into each build's `Licenses/` folder.
2. Collect the installed packages' `LICENSE.md` and `Third Party Notices.md` documents where applicable. Include the Unity Companion License and the complete URP NVIDIA notice in both release and compatibility packages. Verify notices against the final dependency list and the actual served files.
3. Resolve the cloth recording's upstream provenance if required by the publisher. Audit any added music, voices, recordings, fonts, imported models and brand names. Keep future edits traceable to the original asset IDs.
4. Review organization-specific Unity terms and any enabled service, privacy or platform requirements before publishing. This source inventory establishes no publication approval.

## URP third-party notice

Reproduced verbatim from the installed `com.unity.render-pipelines.universal` 17.0.4 package's `Third Party Notices.md`.

```text
This package contains third-party software components governed by the license(s) indicated below:
---------

Component Name: FXAA3_11.h (renamed to FXAA3_11.hlsl)

License Type: FXAA3_11.h License

Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.

https://github.com/hghdev/NVIDIAGameWorks-GraphicsSamples/blob/master/samples/es3-kepler/FXAA/FXAA3_11.h

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:
 * Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
 * Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.
 * Neither the name of NVIDIA CORPORATION nor the names of its
   contributors may be used to endorse or promote products derived
   from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ``AS IS'' AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Paintball 3D V2 · field, motion and audio revisions

V1 source notes above remain historical. The original 28 WAV clips and Unity import metadata now live at `Assets/Paintball/AudioV1/` outside Resources. They remain the input library for the new runtime Vorbis files. Run [mix_v2.py](Tools/Audio/mix_v2.py) from the project root with NumPy, SoundFile and imageio-ffmpeg. Its source dictionary lists the matching original files. FFmpeg is an offline production tool. No FFmpeg executable is distributed with the game.

- **Floodlights** and **Fast Lane** are original instrumental tracks produced with OpenAI Sound for this game. The mix trims to matched musical phrases, crossfades the loop boundary and matches RMS levels. The prior V1 track remains the score and pause cue. Live play retains its zero music level. Matching original recordings are kept separately from the browser files.
- New original Sound effects include pressurized vinyl impacts, passing paintballs, wood, metal and stone contacts. Ambient recordings generated with Sound cover forest, factory, port and desert. They are generated sounds, not additional field recordings. The V1 individual CC0 recordings documented above are the real samples used for marker, footfall, clothing, mechanism, crowd and paint layers. Voice recordings are the original English takes. The revised runtime includes both clip variations and material-specific blends. No new external track or subscription was acquired. Generated content is subject to the applicable OpenAI terms. No exclusivity is claimed.
- The venue assets and field pack tools under [Tools/Fields](Tools/Fields/) and the Blender model and procedural movement under [Tools/Models](Tools/Models/) and Assets/Paintball were developed for this project. These additions use no third-party motion clips or outside map packages. The five menu previews are captures of the actual venues. The original UI and gameplay font notices still apply.
- Distribution paths for audio and field files are `StreamingAssets/Audio/` and `StreamingAssets/Fields/`. Only the active field pack is needed during play. Sources and tools are outside the web distribution.




