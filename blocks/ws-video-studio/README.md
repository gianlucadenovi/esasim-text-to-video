# Video Studio

Three steps to short videos: what happens, the look (style, camera, light), the cut (length, format, how many); a gear for the model and GPU; Make starts a run and follows it with wavy rings

Wire the Live telemetry of the Text to video block (node id gen) into Live progress. Step 1: the scene, with example ideas. Step 2: styles, a camera move and a light, added to your words (the line under them shows what the model reads). Step 3: the length, how many videos (one seed each) and the format: landscape, portrait or square, sized for the model. The gear opens the model, Run on, file size, first seed, steps, guidance and what to avoid. Make the videos starts a run with these settings for that run only; the run screen shows the download, each video being filmed and sent. After a run: Change the look, New takes (the next seeds: new videos of the same idea) or Something else. The view stays as it is when a run starts. The EsaSim logo comes from the project's assets (textures/esacode-logo.png).

An [EsaSim](https://esacode.com/) blueprint block: a view that draws in the browser, in JavaScript (`frontend.js`, `function render(ctx)`).

| | |
|---|---|
| Block | `ws-video-studio` · version 2 |
| Workspace | Gianluca De Novi's workspace |
| Author | Gianluca De Novi |

## Inputs

| Port | Type | Description |
|---|---|---|
| `status` Live progress | Live telemetry | Several connections. Optional. |

## Settings

| Key | Type | Default | Description |
|---|---|---|---|
| `gen_node` Text to video node id | text | `"gen"` |  |

## Use it in EsaSim

In a workspace, open **Projects > Blocks > New block**, choose this kind of block, copy the ports and settings above and paste the code; or ask an AI assistant connected to EsaSim (MCP) to create it from this folder.
