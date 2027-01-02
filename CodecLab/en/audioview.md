---
title: "AudioView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AudioView.swift#L15-L429"
---

The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

```swift
struct AudioView: View
```

## Overview

“Crea serie audio” (Create audio series) encodes the track with the two AAC encoders (FFmpeg and Apple) at five bitrates. For each encode you see the actual bitrate, the size and the time and, if the file also has video, how much the audio weighs in the complete file. Audio quality is not measured, because FFmpeg has no perceptual metric for audio: each encoded file can, however, be listened to, and compared with the original, to judge it by ear ([`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)).

## Properties

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Opens the report on an original file.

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

- `struct` [`ExperimentsView`](/CodecLab/en/experimentsview/)

  The Video experiments section: where encodes are prepared and launched.

- `struct` [`AnalysisView`](/CodecLab/en/analysisview/)

  The Quality analysis section: where the results of the analyses are read and the encodes are compared.

- `class` [`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)

  Plays the .m4a files of the audio experiments and the original files, one at a time.

- `struct` [`ReportView`](/CodecLab/en/reportview/)

  The Reports section: the end point of the work on a file.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).
