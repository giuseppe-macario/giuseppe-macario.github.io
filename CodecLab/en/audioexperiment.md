---
title: "AudioExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L156-L198"
---

An audio experiment: only the audio track of a file, encoded in AAC at a certain bitrate.

```swift
struct AudioExperiment: Identifiable, Codable
```

## Overview

It is used to measure how much the audio weighs and how far it deviates from the requested bitrate, with the two encoders. Audio is studied separately from video: the size of a complete file is the sum of the two parts, so there is no need to encode every combination of video and audio.

## Initializers

### <a id="init(source:encoder:bitratekbps:clip:)" href="#init(source:encoder:bitratekbps:clip:)">`init(source:encoder:bitrateKbps:clip:)`</a>

```swift
init(
    source: MediaLibraryItem,
    encoder: AudioEncoder,
    bitrateKbps: Int,
    clip: ClipRange?
)
```

Creates an audio experiment ready to be encoded.

#### Parameters

- `source`

  The original file, taken from the Library.

- `encoder`

  The AAC encoder to use.

- `bitrateKbps`

  The target bitrate, in kb/s.

- `clip`

  The part of the file to encode; `nil` for the whole file.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

The experiment's identifier.

### <a id="sourcevideoid" href="#sourcevideoid">`sourceVideoID`</a>

```swift
let sourceVideoID: UUID
```

The identifier of the original file in the Library ([`id`](/CodecLab/en/medialibraryitem/#id)).

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

The name of the original file.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

The bookmark of the original file.

### <a id="encoder" href="#encoder">`encoder`</a>

```swift
let encoder: AudioEncoder
```

The AAC encoder used.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Int
```

The target bitrate, in kb/s.

### <a id="clip" href="#clip">`clip`</a>

```swift
let clip: ClipRange?
```

The part of the file to encode; `nil` for the whole file.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus = .ready
```

The experiment's saved status.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

The bookmark of the produced .m4a file.

### <a id="output" href="#output">`output`</a>

```swift
var output: AudioOutputInfo?
```

The measurements of the produced file, present after a successful encode.

## Type properties

### <a id="seriesbitrateskbps" href="#seriesbitrateskbps">`seriesBitratesKbps`</a>

```swift
static let seriesBitratesKbps = [64, 96, 128, 192, 256]
```

The bitrates (kb/s) of an audio series.

## Type methods

### <a id="averagemeasuredkbps(_:)" href="#averagemeasuredkbps(_:)">`averageMeasuredKbps(_:)`</a>

```swift
static func averageMeasuredKbps(_ experiments: [AudioExperiment]) -> [Int: Double]
```

The measured bitrate for each target bitrate, averaged across the encoders.

#### Parameters

- `experiments`

  The audio experiments; those not encoded yet do not count.

#### Returns

The average measured bitrate, in kb/s, by target bitrate.

## See Also

### Experiments and encoding settings

- `struct` [`EncodingExperiment`](/CodecLab/en/encodingexperiment/)

  A video experiment: an original file, the settings with which to encode it and, after the encode, the produced file with its measurements.

- `struct` [`EncodingSettings`](/CodecLab/en/encodingsettings/)

  All the settings of a video encode: codec, profile, encoder, bitrate control, GOP, B-frames, audio and optional clip.

- `enum` [`VideoCodec`](/CodecLab/en/videocodec/)

  The video codecs CodecLab can use: H.264 (also called AVC), the most widespread, and H.265 (HEVC), more recent and efficient.

- `enum` [`VideoProfile`](/CodecLab/en/videoprofile/)

  The encoding profile: the set of compression tools the encoder can use.

- `enum` [`EncodingBackend`](/CodecLab/en/encodingbackend/)

  Where encoding takes place: on the Apple chip's video block (hardware, through VideoToolbox) or on the CPU (software, with x264 and x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/en/encodingratecontrolmode/)

  The way the encoder decides how many bits to use.

- `enum` [`AudioEncodingMode`](/CodecLab/en/audioencodingmode/)

  What to do with the audio track when encoding a video: copy it as is, with no loss and no extra time, or re-encode it in AAC at a chosen bitrate.

- `struct` [`ClipRange`](/CodecLab/en/cliprange/)

  The part of the file to use in the experiments: a start and a duration, in seconds.

- `enum` [`ComparisonSeries`](/CodecLab/en/comparisonseries/)

  The eight encodes of “Crea serie” (Create series): the same codec in hardware and in software, at the same four bitrates.

- `struct` [`CurveKey`](/CodecLab/en/curvekey/)

  The identity of a quality/bitrate curve: everything that distinguishes a configuration, except the value of bitrate, CRF or QP that varies along the curve.

- `enum` [`ExperimentStatus`](/CodecLab/en/experimentstatus/)

  The status of a video or audio experiment: ready, completed or failed.

- `struct` [`EncodingOutputInfo`](/CodecLab/en/encodingoutputinfo/)

  The measurements of the video produced by a successful encode: file size, duration, actual bitrate and time taken.

- `enum` [`AudioEncoder`](/CodecLab/en/audioencoder/)

  The two AAC encoders that Audio experiments compares: FFmpeg's internal one and Apple's (AudioToolbox), the same one used by macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/en/audiooutputinfo/)

  The measurements of the .m4a file produced by an audio experiment: size, actual bitrate, duration and encoding time.
