---
title: "LibraryStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/LibraryStore.swift#L12-L132"
---

The original files of the Library, saved in `MediaLibrary.json`.

```swift
@MainActor
@Observable
final class LibraryStore
```

## Overview

It takes care of what concerns only the Library: adding a file (or recognizing it if it is already there), updating an item, finding the current location of a file through its bookmark. Errors are thrown: it is [`AppViewModel`](/CodecLab/en/appviewmodel/) that shows them.

## Initializers

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL)
```

Creates the Library, empty: its content is read with [`load()`](/CodecLab/en/librarystore/#load%28%29).

#### Parameters

- `directory`

  The data folder.

## Properties

### <a id="items" href="#items">`items`</a>

```swift
private(set) var items: [MediaLibraryItem] = []
```

The Library files, most recent first.

### <a id="store" href="#store">`store`</a>

```swift
let store: JSONStore<MediaLibraryItem>
```

The Library file; [`ExperimentRecords`](/CodecLab/en/experimentrecords/) also uses it, to save it together with the experiments.

## Methods

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> String?
```

Reads the saved Library.

#### Returns

A warning to show, if something was not read.

### <a id="item(_:)" href="#item(_:)">`item(_:)`</a>

```swift
func item(_ id: UUID?) -> MediaLibraryItem?
```

The item with the given identifier.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ updated: [MediaLibraryItem]) throws
```

Saves a new list and, if the save succeeds, adopts it.

### <a id="adopt(_:)" href="#adopt(_:)">`adopt(_:)`</a>

```swift
func adopt(_ saved: [MediaLibraryItem])
```

Adopts a list that has already been saved (by a transaction on several stores).

### <a id="update(_:_:)" href="#update(_:_:)">`update(_:_:)`</a>

```swift
func update(
    _ id: UUID,
    _ change: (inout MediaLibraryItem) -> Void
) throws
```

Modifies an item and saves. If the item no longer exists, it does nothing.

### <a id="add(_:document:)" href="#add(_:document:)">`add(_:document:)`</a>

```swift
func add(
    _ url: URL,
    document: FFprobeDocument
) throws -> UUID
```

Adds a file to the Library, if it is not already there.

If it is already there, it completes the video data and the duration that were not read at import (for example, with an unknown frame rate, or with an earlier version of the app).

#### Parameters

- `url`

  The file.

- `document`

  The information read by FFprobe.

#### Returns

The identifier of the item, new or existing.

### <a id="url(for:)" href="#url(for:)">`url(for:)`</a>

```swift
func url(for id: UUID) throws -> URL
```

The current location of a Library file; saves the updated bookmark, if macOS has provided a new one.

#### Throws

[`MediaLibraryError`](/CodecLab/en/medialibraryerror/) if the item no longer exists or the file cannot be reached.

### <a id="reachableurls()" href="#reachableurls()">`reachableURLs()`</a>

```swift
func reachableURLs() -> [URL]
```

The current locations of all the reachable Library files, without mounting disks.

## See Also

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

- `enum` [`ContentSection`](/CodecLab/en/contentsection/)

  The sections listed in the sidebar, in the order in which you work.

- `class` [`AppViewModel`](/CodecLab/en/appviewmodel/)

  The meeting point between the interface and the rest of the app.

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).
