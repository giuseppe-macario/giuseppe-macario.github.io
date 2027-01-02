---
title: "SourceAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L348-L355"
---

The frame scan of the original file: how many I, P and B frames it contains and their sequence.

```swift
struct SourceAnalysisResult: Codable, Sendable
```

## Overview

It is started from the Library and saved together with the file's fingerprint ([`FileFingerprint`](/CodecLab/en/filefingerprint/)): if the file changes, the result is no longer shown, because it would no longer describe it.

## Properties

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
let frameTypes: VideoFrameTypeSummary
```

How many frames of each type the video contains.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

The date of the scan.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

The fingerprint of the file at the time of the scan.

## See Also

### Analysis of the original video

- `enum` [`ComplexityProbe`](/CodecLab/en/complexityprobe/)

  The trial encode that measures how hard a video is to compress, in order to choose the bitrates of “Crea serie” (Create series).

- `struct` [`ComplexityMeasurement`](/CodecLab/en/complexitymeasurement/)

  The result of the trial encode on the whole original file, shown in the Library.

- `struct` [`FileFingerprint`](/CodecLab/en/filefingerprint/)

  The fingerprint of a file: size and modification date.
