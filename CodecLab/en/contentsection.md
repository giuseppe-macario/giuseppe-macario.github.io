---
title: "ContentSection"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L46-L61"
---

The sections listed in the sidebar, in the order in which you work.

```swift
enum ContentSection: Hashable
```

## Overview

You start from System (the installed tools) and Library (the original files), continue with the video and audio experiments and the quality analysis, and arrive at the reports and the search.

## Cases

### <a id="library" href="#library">`library`</a>

```swift
case library
```

The imported files and their information.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
case experiments
```

The video experiments: configuration, encoding, comparison series.

### <a id="analysis" href="#analysis">`analysis`</a>

```swift
case analysis
```

The quality analysis: metrics, curves, worst frames.

### <a id="audio" href="#audio">`audio`</a>

```swift
case audio
```

The audio experiments.

### <a id="search" href="#search">`search`</a>

```swift
case search
```

The search in words among experiments, analyses and reports, with Apple Intelligence.

### <a id="report" href="#report">`report`</a>

```swift
case report
```

The report on an original file: the end point of the work.

### <a id="system" href="#system">`system`</a>

```swift
case system
```

The Mac in use and the status of FFmpeg and its components; it is the initial section.

## See Also

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

- `class` [`AppViewModel`](/CodecLab/en/appviewmodel/)

  The meeting point between the interface and the rest of the app.

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).
