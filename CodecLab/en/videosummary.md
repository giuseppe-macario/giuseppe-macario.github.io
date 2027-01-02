---
title: "VideoSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L76-L105"
---

The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

```swift
struct VideoSummary: Codable, Equatable
```

## Overview

They are read once, when the file is added to the Library, and are used, for example, to suggest the recommended GOP or to say in the report whether the original is already compressed.

## Initializers

### <a id="init(document:)" href="#init(document:)">`init(document:)`</a>

```swift
init?(document: FFprobeDocument)
```

Obtains the characteristics from the document's video track.

#### Parameters

- `document`

  The information read by FFprobe.

#### Returns

`nil` if the file has no video or if its resolution and frame rate are not known.

## Properties

### <a id="width" href="#width">`width`</a>

```swift
let width: Int
```

The width, in pixels.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int
```

The height, in pixels.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double
```

The frame rate.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitrateBitsPerSecond`</a>

```swift
let bitrateBitsPerSecond: Int64?
```

The bitrate of the video track (or, if not known, of the whole file), in bits per second.

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
let isUncompressed: Bool
```

True if the video is uncompressed, as in .y4m files.

## See Also

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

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
