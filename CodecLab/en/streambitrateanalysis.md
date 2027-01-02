---
title: "StreamBitrateAnalysis"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L267-L284"
---

The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

```swift
struct StreamBitrateAnalysis: Sendable
```

## Overview

The Library shows it in the file's details. Knowing whether the original has a constant or variable bitrate helps in interpreting the comparisons.

## Properties

### <a id="streamindex" href="#streamindex">`streamIndex`</a>

```swift
let streamIndex: Int
```

The position of the track in the container.

### <a id="mode" href="#mode">`mode`</a>

```swift
let mode: StreamBitrateMode
```

Constant, variable or undetermined.

### <a id="classificationmethod" href="#classificationmethod">`classificationMethod`</a>

```swift
let classificationMethod: StreamBitrateClassificationMethod
```

How the classification was obtained.

### <a id="averagebitratebitspersecond" href="#averagebitratebitspersecond">`averageBitRateBitsPerSecond`</a>

```swift
let averageBitRateBitsPerSecond: Int64?
```

The measured average bitrate, in bits per second.

### <a id="sampleddurationseconds" href="#sampleddurationseconds">`sampledDurationSeconds`</a>

```swift
let sampledDurationSeconds: Double
```

The analyzed duration, in seconds.

### <a id="coefficientofvariation" href="#coefficientofvariation">`coefficientOfVariation`</a>

```swift
let coefficientOfVariation: Double?
```

The variability of the bitrate across the 5-second windows (standard deviation / mean).

### <a id="analyzedwindowcount" href="#analyzedwindowcount">`analyzedWindowCount`</a>

```swift
let analyzedWindowCount: Int
```

The number of 5-second windows analyzed.

### <a id="analyzedframecount" href="#analyzedframecount">`analyzedFrameCount`</a>

```swift
let analyzedFrameCount: Int
```

The number of MPEG Audio frames read (0 for other codecs).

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

- `struct` [`FFprobeFormat`](/CodecLab/en/ffprobeformat/)

  The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).
