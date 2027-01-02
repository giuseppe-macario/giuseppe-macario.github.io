---
title: "ExperimentsView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/ExperimentsView.swift#L20-L684"
---

The Video experiments section: where encodes are prepared and launched.

```swift
struct ExperimentsView: View
```

## Overview

You choose the original file and configure codec, profile, encoder, bitrate control, audio and optional clip (GOP and, in software, B-frames on the same line). Then, with the two buttons one below the other:

- “Crea esperimento” (Create experiment) prepares a single encode with the chosen settings;
- “Crea serie hardware / software” (Create hardware / software series) prepares up to eight encodes, with bitrates suited to the video, to compare the two encoders.

Encodes and analyses start in a queue. Below is the list of saved experiments, with status, measurements, quality summary and link to the analysis.

## Properties

### <a id="onshowanalysis" href="#onshowanalysis">`onShowAnalysis`</a>

```swift
let onShowAnalysis: (UUID) -> Void
```

Opens the Quality analysis section on the given analysis.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## See Also

### Window sections

- `struct` [`SystemView`](/CodecLab/en/systemview/)

  The System section, the first one you see: what is on the Mac and what CodecLab needs.

- `struct` [`LibraryView`](/CodecLab/en/libraryview/)

  The Library section: the original files to work on.

- `struct` [`SourceDetailView`](/CodecLab/en/sourcedetailview/)

  The details of the file selected in the Library: container, tracks, bitrate and analysis of the original video.

- `struct` [`MediaDetailsView`](/CodecLab/en/mediadetailsview/)

  The information about a file's container and tracks, with the bitrate analysis (constant or variable).

- `struct` [`AnalysisView`](/CodecLab/en/analysisview/)

  The Quality analysis section: where the results of the analyses are read and the encodes are compared.

- `struct` [`AudioView`](/CodecLab/en/audioview/)

  The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

- `class` [`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)

  Plays the .m4a files of the audio experiments and the original files, one at a time.

- `struct` [`ReportView`](/CodecLab/en/reportview/)

  The Reports section: the end point of the work on a file.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).
