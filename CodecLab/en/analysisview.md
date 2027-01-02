---
title: "AnalysisView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AnalysisView.swift#L15-L747"
---

The Quality analysis section: where the results of the analyses are read and the encodes are compared.

```swift
struct AnalysisView: View
```

## Overview

At the top, for the chosen video, the quality/bitrate curve of each configuration, with the BD-rate summarizing how much bitrate one configuration saves over another. Below, a tab for each analysis: the mean metrics, the VMAF, QP and size of every frame along the video, and the visual comparison of a frame with the original. The guide, closed at first, explains encoding parameters and metrics.

## Properties

### <a id="analysistoshowid" href="#analysistoshowid">`analysisToShowID`</a>

```swift
@Binding var analysisToShowID: UUID?
```

The analysis to go to on opening, from “Vedi analisi” (See analysis) in Video experiments; it goes back to `nil` after scrolling.

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Opens the Report section on the given original file.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Type properties

### <a id="guidemarkdown" href="#guidemarkdown">`guideMarkdown`</a>

```swift
static var guideMarkdown: String { get }
```

The guide in Markdown, to copy or save.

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

- `struct` [`AudioView`](/CodecLab/en/audioview/)

  The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

- `class` [`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)

  Plays the .m4a files of the audio experiments and the original files, one at a time.

- `struct` [`ReportView`](/CodecLab/en/reportview/)

  The Reports section: the end point of the work on a file.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).
