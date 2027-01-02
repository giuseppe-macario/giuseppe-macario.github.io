---
title: "ComplexityMeasurement"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L116-L125"
---

The result of the trial encode on the whole original file, shown in the Library.

```swift
struct ComplexityMeasurement: Codable, Sendable
```

## Overview

It is obtained with the Library button or with “Crea serie” (Create series) without a clip, and is saved together with the file's fingerprint ([`FileFingerprint`](/CodecLab/en/filefingerprint/)): if the file changes, the result is no longer shown.

## Properties

### <a id="referencekbps" href="#referencekbps">`referenceKbps`</a>

```swift
let referenceKbps: Double
```

The bitrate of the trial encode (x264, CRF 23), in kb/s.

### <a id="issampled" href="#issampled">`isSampled`</a>

```swift
let isSampled: Bool
```

True if the trial was run on three samples instead of the whole video.

### <a id="measuredat" href="#measuredat">`measuredAt`</a>

```swift
let measuredAt: Date
```

The date of the measurement.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

The fingerprint of the file at the time of the measurement.

## See Also

### Analysis of the original video

- `struct` [`SourceAnalysisResult`](/CodecLab/en/sourceanalysisresult/)

  The frame scan of the original file: how many I, P and B frames it contains and their sequence.

- `enum` [`ComplexityProbe`](/CodecLab/en/complexityprobe/)

  The trial encode that measures how hard a video is to compress, in order to choose the bitrates of “Crea serie” (Create series).

- `struct` [`FileFingerprint`](/CodecLab/en/filefingerprint/)

  The fingerprint of a file: size and modification date.
