---
title: "FFprobeDocument"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L11-L47"
---

The information about a file read by FFprobe: the tracks it contains and the container.

```swift
struct FFprobeDocument: Decodable, Sendable
```

## Overview

It is what CodecLab knows about a file just added to the Library: whether it has video and audio, with which codecs, resolution, frame rate, duration and bitrate. It is also used to decide whether the file can be used: images and non-media files are rejected (see [`isUsableMedia`](/CodecLab/en/ffprobedocument/#isusablemedia)).

## Initializers

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Properties

### <a id="streams" href="#streams">`streams`</a>

```swift
let streams: [FFprobeStream]
```

The tracks of the file, in container order.

### <a id="format" href="#format">`format`</a>

```swift
let format: FFprobeFormat?
```

The information about the container.

### <a id="videostream" href="#videostream">`videoStream`</a>

```swift
var videoStream: FFprobeStream? { get }
```

The first real video track, the one used by encoding and analysis (cover art does not count).

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
var hasAudio: Bool { get }
```

True if the file contains at least one audio track.

### <a id="isusablemedia" href="#isusablemedia">`isUsableMedia`</a>

```swift
var isUsableMedia: Bool { get }
```

True if the file is a video or audio file that CodecLab can use.

FFprobe also reads images (PNG, JPEG… as one-frame videos) and even text or unknown files (with the "tty" format): these do not belong in the Library.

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
