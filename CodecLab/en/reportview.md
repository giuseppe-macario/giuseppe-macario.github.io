---
title: "ReportView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/ReportView.swift#L15-L306"
---

The Reports section: the end point of the work on a file.

```swift
struct ReportView: View
```

## Overview

You choose an original file and read its report, written by CodecLab with the measured values: the file, the encodes, the quality (ranking, times, table), the audio and, highlighted, the best encode among those tried. The report recalculates itself when experiments or analyses change, and can be copied or saved as Markdown.

## Properties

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

- `struct` [`AudioView`](/CodecLab/en/audioview/)

  The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

- `class` [`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)

  Plays the .m4a files of the audio experiments and the original files, one at a time.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).
