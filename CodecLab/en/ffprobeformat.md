---
title: "FFprobeFormat"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L52-L81"
---

The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

```swift
struct FFprobeFormat: Decodable, Sendable
```

## Overview

FFprobe returns numbers as text: the computed properties convert them into ready-to-use values.

## Properties

### <a id="formatname" href="#formatname">`formatName`</a>

```swift
let formatName: String?
```

The short names of the format, for example "mov,mp4,m4a,3gp,3g2,mj2".

### <a id="longname" href="#longname">`longName`</a>

```swift
let longName: String?
```

The descriptive name of the format.

### <a id="duration" href="#duration">`duration`</a>

```swift
let duration: String?
```

The duration, in seconds.

### <a id="size" href="#size">`size`</a>

```swift
let size: String?
```

The file size, in bytes.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

The overall bitrate, in bits per second.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

The container's metadata (title, date, encoder…).

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double? { get }
```

The duration, in seconds.

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
var sizeBytes: Int64? { get }
```

The file size, in bytes.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

The overall bitrate, in bits per second.

## See Also

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/en/streambitrateanalysis/)

  The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).
