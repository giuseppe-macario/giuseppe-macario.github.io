---
title: "ContentView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L73-L247"
---

The main window: the sidebar with the sections on the left, the chosen section on the right.

```swift
struct ContentView: View
```

## Overview

Besides showing the sections, the window takes care of what applies to all of them:

- a warning at the top if FFmpeg, FFprobe or libvmaf is missing, with a link to System;
- the window for adding a file to the Library;
- the error messages;
- the job queue indicator in the toolbar.

It also handles the links between sections, for example “Vedi analisi” (See analysis) from an experiment or “Vedi la relazione su questo file” (See the report on this file) from an analysis.

## Properties

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## See Also

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `enum` [`ContentSection`](/CodecLab/en/contentsection/)

  The sections listed in the sidebar, in the order in which you work.

- `class` [`AppViewModel`](/CodecLab/en/appviewmodel/)

  The meeting point between the interface and the rest of the app.

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).
