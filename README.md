<!-- esasim: cover -->
![Text to video](assets/cover.jpg)
<!-- /esasim: cover -->

<div align="center">

# Text to video

**Describe a scene, pick a look, and watch short videos (up to 10 seconds) appear one after the other, made on your own machine by open models from Hugging Face.**

The **Video Studio** takes you through three steps on a sunrise-sky background: what should happen, how it should look (style, camera move, light), and how long and how many. Press **Make the videos**: the worker downloads the model from Hugging Face once and runs it on the machine's NVIDIA GPU, and each video lands whole in **Your videos** as soon as it is made, while the next is being filmed. The gallery keeps every video while the page is open, across runs: watch them large, download the ones you like, trash the rest. Models go from small (1.3 billion parameters, an 8 GB GPU) to the best open ones (Wan 2.2 A14B, LTX-2.5 with sound, for cloud GPUs).

![type](https://img.shields.io/badge/type-Generative%20AI-blue) ![language](https://img.shields.io/badge/language-Python-3776AB) ![runs on](https://img.shields.io/badge/runs%20on-NVIDIA%20GPU-76b900) ![models](https://img.shields.io/badge/models-Hugging%20Face-yellow) [![made with](https://img.shields.io/badge/made%20with-EsaSim-0b7285)](https://esacode.com/)

</div>

## Overview

A video diffusion model starts from random noise covering every frame at once and removes it step by step, guided by the prompt, until a moving scene is left. The noise comes from a **seed**: each seed gives a different video of the same prompt, and the same seed gives the same video again. So one prompt gives as many variants as you ask for, and any one can be made again.

Each video is encoded as an MP4 (H.264, small enough to play in the dashboard) and **sent live, whole, as soon as it is made**: you watch it in full while the model works on the next one. The files, a still of each, a table of what made each video and a summary are the run's results.

The model is downloaded from Hugging Face the first time, only the parts the pipeline needs, into the worker's cache on the machine, and read from there on later runs. Nothing is sent to an online service: the prompts and the videos stay on your machine and in your EsaSim workspace.

## Flows

- **1 · One prompt, several videos**: the **Video Studio** and **Your videos** (below). Start here.
- **2 · A list of prompts**: four different prompts (one per line), two variants each, in the Video review view.
- **3 · Small to large: the models**: the same prompt and seeds on Wan 2.1 1.3B, LTX-Video 2B, Kandinsky 5.0 Video Lite 2B and Wan 2.2 TI2V 5B: their videos side by side, and a chart of the time each takes per video.
- **4 · Browse the kept videos**: the dataset where you saved videos, in the review view.

## The Video Studio

Open flow 1 and switch to **View**.

1. **What should happen?** Describe the subject, what it does and where. Or click an idea (a fox in the snow, a city in the rain, a paper boat, a robot chef…). **Enter** goes on.
2. **How should it look?** Pick any **styles** (cinematic, photoreal, documentary, anime, 3D animation, claymation, watercolor, black-and-white film, vintage VHS, slow motion, timelapse, macro), a **camera** move (static, push in, tracking, orbit, drone, handheld, low angle) and a **light** (golden hour, blue hour, neon night, overcast, studio, candlelight). The line under them shows exactly what the model will read.
3. **How long, how many?** The **length** (the model's own, or 2 to 10 seconds), how many **videos** (1 to 8, one seed each) and the **format**: landscape, portrait (for phones) or square, sized for the chosen model.

The **gear** (top left) opens the settings: the **model**, **Run on** (Auto, NVIDIA GPU or CPU), **file size**, **first seed**, **steps**, **guidance** and what to **avoid** (negative prompt).

**Make the videos** (or **Ctrl+Enter**) starts a run with these settings for that run only; you don't need to edit the Blueprint. The run screen follows it: waiting for a GPU, downloading the model (the first time), filming video *k* of *n*, sending it, with wavy rings moving around the logo. After a run:

- **Change the look**: back to step 2 for the same scene.
- **New takes**: the same settings with the next seeds, for new and different videos of the same idea.
- **Something else**: clears the scene and goes back to step 1, keeping the look and the cut.

The Studio stays as it is when a run starts, and remembers your choices.

## Your videos

Every video made while the page is open, **newest first**. A new run adds its videos to the list; it does not wipe it.

- While a run is going, a card shows the video being filmed, then the video **arriving** with its progress.
- A card plays **under the pointer**; click it to watch it **large**, with sound (LTX-2.x). The arrows (or arrow keys) go through all of them; **Esc** closes. While a video plays large, the Studio's rings move with it.
- **ⓘ** shows what made it: prompt, seed, model, size, steps, guidance, time, device, licence, run.
- **Download** saves the MP4 (`Video_7_seed3.mp4`).
- **🗑 Delete** (or the **Del** key) takes it off the list, with **Undo** for a few seconds. Deleted videos stay hidden.
- **Save all** puts every video in the list, with a `videos.csv` of what made each, into a dataset or one zip.

The videos live in the browser while the page is open; after a reload, the list shows the videos of the last run (from its results). Run results themselves are never deleted: older runs are under **Results**.

## The models

| Model | Size | Video | Length | Licence | GPU |
|---|---|---|---|---|---|
| **Wan 2.1 T2V** (Alibaba), the Studio's default | 1.3B | 832×480, 16 fps | 5 s (up to 10) | Apache-2.0 | 8 GB |
| **Kandinsky 5.0 Video Lite** (Kandinsky Lab), distilled, 16 steps | 2B | 768×512, 24 fps | 5 or 10 s | MIT | 12 GB (8 GB slowly) |
| **Wan 2.2 TI2V** (Alibaba) | 5B | 1280×704, 24 fps | 5 s (up to 10) | Apache-2.0 | 24 GB (8 GB very slowly) |
| **HunyuanVideo 1.5** (Tencent) | 8.3B | 848×480, 24 fps | 5 s (up to 10) | Tencent Hunyuan Community: not for the EU, the UK or South Korea | 14 GB and more |
| **LTX-2.3** (Lightricks), with sound | 19B | 768×512, 24 fps | 5 s (up to 10) | LTX-2 Community | 80 GB: a cloud machine |
| **Wan 2.2 T2V A14B** (Alibaba) | 27B (14B at a time) | 1280×720, 16 fps | 5 s (up to 10) | Apache-2.0 | 80 GB, and 96 GB of computer memory: a cloud machine |
| **LTX-2.5** (Lightricks), the best, with sound | 19B | 960×544, 24 fps | 5 s (up to 10) | LTX-2 Community; gated (a Hugging Face token) | 80 GB: a cloud machine |

Beyond what a model was trained on (Wan: 5 s), motion may slow down or repeat. Any other text-to-video model in the diffusers format can be named on the block instead (Model: Other), from Hugging Face or a folder on the machine.

## Where it runs

- **NVIDIA GPU**: the models compute in bfloat16. A model that fits the GPU runs on it whole; a little too large, its parts take turns on it; larger than that, its layers wait in the computer's memory and are streamed to the GPU group by group as they are needed. It works on an 8 GB GPU, more slowly than on one that holds the whole model; the log says which way each model runs. If the GPU runs out of memory, the block goes on with the next lighter way by itself.
- **CPU**: only for a test (Run on: CPU): a short video takes hours. Tenstorrent cards cannot run these video models yet.

## What you need

- A machine with the EsaSim worker and an NVIDIA GPU (Project › Compute). With an 8 GB GPU, 32 GB of computer memory or more is best (the models wait there).
- Disk space for each model, downloaded the first time: tens of gigabytes per model, most of it the text encoder (Wan 2.1 1.3B: about 29 GB). The block says the size before downloading and checks the free space first.
- Internet access the first time.
- Python packages, installed by the worker the first time: `torch` (with CUDA), `diffusers`, `transformers`, `accelerate`, `safetensors`, `sentencepiece`, `ftfy`, `huggingface_hub`, `imageio-ffmpeg`, `psutil`, `pillow`, `numpy`.
- No account or key. A Hugging Face token saved once in your EsaSim profile (**Profile › Keys**) gives higher download limits and opens gated models (LTX-2.5).

## How to run it

1. Under **Compute**, check that a machine with an NVIDIA GPU is available for this project.
2. Open **1 · One prompt, several videos**, switch to **View**, and go through the three steps of the Video Studio.
3. Press **Make the videos**. The first run downloads the model; then the videos come one after the other into **Your videos**.
4. Watch them, download the good ones, trash the rest; **New takes** for more of the same idea.

A normal Blueprint **Run** also works: it uses the settings stored on the Text to video block.

## What you get

- **Videos**: `video_01_seed1.mp4` and its still `video_01_seed1.jpg`, … (with several prompts `video_01_p1_seed1.mp4`), and `generation.json` (model, licence, settings, time) to make the same videos again.
- **Videos table** `videos.csv`: for each video its prompt, seed, length, frames, size, steps, guidance, sound, the seconds it took, model, licence and device.
- **Summary** `summary.csv`: one row per run (model, size, length, steps, device, memory, seconds per video, loading time, licence); flow 3 joins those of four models into a chart.

## Models and licences

- **Wan 2.1 T2V 1.3B**, [huggingface.co/Wan-AI/Wan2.1-T2V-1.3B-Diffusers](https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B-Diffusers), **Wan 2.2 TI2V 5B**, [huggingface.co/Wan-AI/Wan2.2-TI2V-5B-Diffusers](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B-Diffusers), and **Wan 2.2 T2V A14B**, [huggingface.co/Wan-AI/Wan2.2-T2V-A14B-Diffusers](https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B-Diffusers): Apache-2.0.
- **Kandinsky 5.0 Video Lite**, [huggingface.co/kandinskylab](https://huggingface.co/kandinskylab) (T2V Lite distilled, 16 steps, 5 s and 10 s): MIT.
- **HunyuanVideo 1.5**, [huggingface.co/tencent/HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5) (Diffusers weights by hunyuanvideo-community): Tencent Hunyuan Community licence, which does not apply in the European Union, the United Kingdom and South Korea.
- **LTX-2.3** and **LTX-2.5** (Lightricks): LTX-2 Community licence, free for companies under 10 million US dollars of yearly revenue. LTX-2.5 is gated: accept its terms on Hugging Face and save a token in your profile.
- **LTX-Video 0.9.5** (flow 3), [huggingface.co/Lightricks/LTX-Video-0.9.5](https://huggingface.co/Lightricks/LTX-Video-0.9.5): Open RAIL-M, with use restrictions listed in the licence.
- With another model, the block reads the licence from its model card, records it with every video, and says so in the log when it limits use or is not stated.
- The code of the blocks is EsaSim's.

## Notes

- The videos are not filtered: what they show comes from the prompt. Use the project responsibly, and check the licence of a model before using its videos.
- The first video of a run takes longer (loading and warming up); the Summary gives it apart.
- On the RTX 3070 (8 GB), one 5-second 720p video of Wan 2.2 TI2V 5B took about 50 minutes: for trying ideas, use Wan 2.1 1.3B, the Studio's default.
- Same seed, same prompt, same settings, same model: the same video, on any machine with the same kind of GPU.
- Results up to 5 MB each (25 MB per block) are uploaded to EsaSim; larger ones stay on the machine and are fetched when opened. The live stream carries every video whole regardless, while the run is shown.

<!-- esasim: files of the project -->

---

An [EsaSim](https://esacode.com/) project of the workspace Gianluca De Novi's workspace (generative-ai).

### Blueprints in this repository

- [1 · One prompt, several videos](blueprints/1-one-prompt-several-videos.json) · 3 blocks · version 7
- [2 · A list of prompts](blueprints/2-a-list-of-prompts.json) · 4 blocks
- [3 · Small to large: the models](blueprints/3-small-to-large-the-models.json) · 10 blocks
- [4 · Browse the kept videos](blueprints/4-browse-the-kept-videos.json) · 2 blocks

### Workspace blocks it uses

- [Video Studio](blocks/ws-video-studio) · version 3
- [Your videos · watch, keep, delete](blocks/ws-your-videos-watch-keep-delete) · version 3

### Assets

The files the project's views draw with (3D models, textures, sounds), in [assets/](assets/):

- [textures/esacode-logo.png](assets/textures/esacode-logo.png) · 25 KB

Keys pasted in blocks (secret settings) are not saved here, nor are the team and the results of runs.
