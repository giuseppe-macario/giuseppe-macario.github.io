---
title: "ComplexityProbe"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L17-L110"
---

The trial encode that measures how hard a video is to compress, in order to choose the bitrates of “Crea serie” (Create series).

```swift
enum ComplexityProbe
```

## Overview

The video is encoded with x264 at constant quality (CRF 23): in this mode the encoder does not chase a bitrate but a quality, so the bitrate it obtains tells how many bits that content needs. An almost still video needs few, one full of motion or detail needs many. This way the ladder of the series adapts to the video instead of being fixed.

Videos of up to 30 seconds are tried in full; longer ones on three 5-second samples, taken at the center of each third, so as not to wait too long.

## Type properties

### <a id="crf" href="#crf">`crf`</a>

```swift
static let crf = 23
```

The quality level of the trial: x264's default CRF.

### <a id="preset" href="#preset">`preset`</a>

```swift
static let preset = "veryfast"
```

The x264 preset: fast, because the trial only has to measure, not produce a file to watch.

### <a id="sampleseconds" href="#sampleseconds">`sampleSeconds`</a>

```swift
static let sampleSeconds = 5.0
```

The duration of each sample, in seconds. No less than this: every sample begins with an I frame, which weighs more than the others and would inflate the estimate on short samples.

### <a id="wholevideolimitseconds" href="#wholevideolimitseconds">`wholeVideoLimitSeconds`</a>

```swift
static let wholeVideoLimitSeconds = 30.0
```

Up to this duration the video is encoded in full: the trial costs little.

## Type methods

### <a id="samples(start:duration:)" href="#samples(start:duration:)">`samples(start:duration:)`</a>

```swift
static func samples(
    start: Double,
    duration: Double
) -> [ClipRange]
```

The parts of the video to encode.

A short video is encoded in full. A long one is divided into three equal parts, and the central 5 seconds of each are taken (around 1/6, 1/2 and 5/6 of the duration): this leaves out the beginning and the end, often with titles, fades or black, and the choice is always the same for the same file.

#### Parameters

- `start`

  The start of the part of the video used by the series, in seconds (0, or the start of the clip).

- `duration`

  Its duration, in seconds.

#### Returns

The samples, in order.

### <a id="arguments(sourceurl:sample:destinationurl:)" href="#arguments(sourceurl:sample:destinationurl:)">`arguments(sourceURL:sample:destinationURL:)`</a>

```swift
static func arguments(
    sourceURL: URL,
    sample: ClipRange,
    destinationURL: URL
) -> [String]
```

The FFmpeg arguments for encoding a sample.

Only the video track, with x264 at a fast preset, written as an H.264 stream with no container: the size of the file is that of the video data alone.

### <a id="referencebitratekbps(sourceurl:start:duration:processcontrol:)" href="#referencebitratekbps(sourceurl:start:duration:processcontrol:)">`referenceBitrateKbps(sourceURL:start:duration:processControl:)`</a>

```swift
static func referenceBitrateKbps(
    sourceURL: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl? = nil
) async throws -> Double
```

The reference bitrate of the video: the average bitrate of the trial encode.

#### Parameters

- `sourceURL`

  The original file.

- `start`

  The start of the part of the video used by the series, in seconds.

- `duration`

  Its duration, in seconds.

- `processControl`

  The control of the job, for pausing and cancelling; `nil` outside the queue.

#### Returns

The bitrate in kb/s.

#### Throws

An FFmpeg error, or if the trial produces no data.

## See Also

### Analysis of the original video

- `struct` [`SourceAnalysisResult`](/CodecLab/en/sourceanalysisresult/)

  The frame scan of the original file: how many I, P and B frames it contains and their sequence.

- `struct` [`ComplexityMeasurement`](/CodecLab/en/complexitymeasurement/)

  The result of the trial encode on the whole original file, shown in the Library.

- `struct` [`FileFingerprint`](/CodecLab/en/filefingerprint/)

  The fingerprint of a file: size and modification date.
