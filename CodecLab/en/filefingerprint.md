---
title: "FileFingerprint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L361-L375"
---

The fingerprint of a file: size and modification date.

```swift
struct FileFingerprint: Codable, Equatable, Sendable
```

## Overview

If either changes, the file is no longer the one that was analyzed. It is a quick check that does not require reading the file again.

## Initializers

### <a id="init(of:)" href="#init(of:)">`init(of:)`</a>

```swift
init(of url: URL)
```

Reads the fingerprint of a file.

#### Parameters

- `url`

  The file. If it cannot be read, both values are `nil`.

## Properties

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
let sizeBytes: Int64?
```

The size, in bytes.

### <a id="modificationdate" href="#modificationdate">`modificationDate`</a>

```swift
let modificationDate: Date?
```

The date of the last modification.

## See Also

### Analysis of the original video

- `struct` [`SourceAnalysisResult`](/CodecLab/en/sourceanalysisresult/)

  The frame scan of the original file: how many I, P and B frames it contains and their sequence.

- `enum` [`ComplexityProbe`](/CodecLab/en/complexityprobe/)

  The trial encode that measures how hard a video is to compress, in order to choose the bitrates of “Crea serie” (Create series).

- `struct` [`ComplexityMeasurement`](/CodecLab/en/complexitymeasurement/)

  The result of the trial encode on the whole original file, shown in the Library.
