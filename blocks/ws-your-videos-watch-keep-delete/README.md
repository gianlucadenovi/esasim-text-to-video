# Your videos · watch, keep, delete

Every video made while the page is open, newest first: each arrives whole as soon as it is made and stays across runs; play under the pointer, watch large, download, details, trash with Undo

Wire the Text to video block's Videos into Videos, its Videos table into Table and its Live telemetry into Live. Each video arrives whole on the live stream as soon as it is made (a card shows it arriving) and is kept in the browser: a new run adds its videos to the list instead of replacing it. A card plays under the pointer; click it to watch it large (arrows go through all, Del deletes, Esc closes). The info button shows the prompt, seed, model, size and time; the download button saves the MP4; the trash deletes it from the list, with Undo. Save all gives every video and a videos.csv, into a dataset or as one zip. While a video plays large its sound moves the Video Studio's rings.

An [EsaSim](https://esacode.com/) blueprint block: a view that draws in the browser, in JavaScript (`frontend.js`, `function render(ctx)`).

| | |
|---|---|
| Block | `ws-your-videos-watch-keep-delete` · version 3 |
| Workspace | Gianluca De Novi's workspace |
| Author | Gianluca De Novi |

## Inputs

| Port | Type | Description |
|---|---|---|
| `videos` Videos | Files (mp4, jpg, json) | Several connections. Optional. |
| `table` Videos table | Table (csv) | Several connections. Optional. |
| `live` Live | Stream | The Live telemetry of Text to video: the whole videos as they are made Several connections. Optional. |

## Settings

| Key | Type | Default | Description |
|---|---|---|---|
| `size` Card size | select | `"medium"` |  |
| `volume` Volume | number | `80` |  |

## Use it in EsaSim

In a workspace, open **Projects > Blocks > New block**, choose this kind of block, copy the ports and settings above and paste the code; or ask an AI assistant connected to EsaSim (MCP) to create it from this folder.
