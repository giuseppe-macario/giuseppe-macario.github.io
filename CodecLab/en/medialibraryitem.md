---
title: "MediaLibraryItem"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L16-L69"
---

A Library file: the original video (or audio) from which all the experiments start.

```swift
struct MediaLibraryItem: Identifiable, Codable
```

## Overview

It is added with “Aggiungi file…” (Add file…), with ⌘O or by dragging it from the Finder. When it is added, CodecLab uses FFprobe to read its main characteristics (whether it has video and audio, resolution, frame rate, duration), so the sections can offer only the suitable files and limit clips to the duration of the file without reopening it every time.

The file is not copied: it is found through a bookmark ([`Bookmark`](/CodecLab/en/bookmark/)), even if it has been moved or renamed in the meantime.

## Initializers

### <a id="init(url:document:)" href="#init(url:document:)">`init(url:document:)`</a>

```swift
init(
    url: URL,
    document: FFprobeDocument
) throws
```

Creates the item for a file that has just been imported.

#### Parameters

- `url`

  The file to import.

- `document`

  The information read by FFprobe.

#### Throws

An error if the file's bookmark cannot be created.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

The identifier of the item, which the experiments refer to.

### <a id="name" href="#name">`name`</a>

```swift
let name: String
```

The name of the file when it was imported.

### <a id="dateadded" href="#dateadded">`dateAdded`</a>

```swift
let dateAdded: Date
```

The import date.

### <a id="bookmarkdata" href="#bookmarkdata">`bookmarkData`</a>

```swift
var bookmarkData: Data
```

The bookmark of the file.

### <a id="hasvideo" href="#hasvideo">`hasVideo`</a>

```swift
let hasVideo: Bool
```

True if the file has a video track (the cover art of audio files does not count).

Video experiments offers only files with video.

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
let hasAudio: Bool
```

True if the file has at least one audio track.

Audio experiments offers only files with audio.

### <a id="frametypescan" href="#frametypescan">`frameTypeScan`</a>

```swift
var frameTypeScan: SourceAnalysisResult?
```

The latest I/P/B frame scan, if it has been run.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement?
```

The latest measurement of compression difficulty, if it has been run.

It is missing in files added before it was recorded: it is obtained from the Library.

### <a id="video" href="#video">`video`</a>

```swift
var video: VideoSummary?
```

The characteristics of the video track; `nil` for audio-only files.

If they are missing, they are completed by selecting the file in the Library again.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

The duration of the file, in seconds: it limits the clip in the experiments.

It is missing in files added before it was recorded: it is completed by selecting the file in the Library again.

## Type properties

### <a id="allowedcontenttypes" href="#allowedcontenttypes">`allowedContentTypes`</a>

```swift
static let allowedContentTypes: [UTType]
```

The types of file that can be added to the Library: video and audio recognized by macOS, plus the formats used in encoding tests that macOS does not know (Y4M, MKV, raw streams…). Images, PDFs, text and the like can be neither chosen nor dragged.

## Type methods

### <a id="issupportedfile(_:)" href="#issupportedfile(_:)">`isSupportedFile(_:)`</a>

```swift
static func isSupportedFile(_ url: URL) -> Bool
```

True if the file is of a type that can be added to the Library (from its extension).

#### Parameters

- `url`

  The file.

## See Also

### Library files

- `struct` [`VideoSummary`](/CodecLab/en/videosummary/)

  The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

- `enum` [`Bookmark`](/CodecLab/en/bookmark/)

  The creation and resolution of bookmarks: references to a file that macOS can find even if the file is moved or renamed.

- `enum` [`MediaLibraryError`](/CodecLab/en/medialibraryerror/)

  The errors concerning the files of the Library and of the experiments, with an understandable message: for example, an original file moved to a disk that is not connected.

- `enum` [`FileIdentity`](/CodecLab/en/fileidentity/)

  The comparison between two files: it tells whether two locations point to the same file on disk.

- `struct` [`FFprobeDocument`](/CodecLab/en/ffprobedocument/)

  The information about a file read by FFprobe: the tracks it contains and the container.

- `struct` [`FFprobeStream`](/CodecLab/en/ffprobestream/)

  A track of the file (video, audio or other), as described by FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/en/ffprobeformat/)

  The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/en/streambitrateanalysis/)

  The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).
