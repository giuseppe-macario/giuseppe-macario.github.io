---
title: "CodecLabApp"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L12-L40"
---

CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

```swift
@main
struct CodecLabApp: App
```

## Overview

It creates the shared state, [`AppViewModel`](/CodecLab/en/appviewmodel/), only once and passes it to all windows, so every section sees the same files, experiments and analyses. It also adds the command Archivio › Aggiungi file… (File › Add file…, ⌘O).

## Properties

### <a id="body" href="#body">`body`</a>

```swift
var body: some Scene { get }
```

## See Also

### The app and its state

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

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
