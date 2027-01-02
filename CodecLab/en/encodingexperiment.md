---
title: "EncodingExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L81-L127"
---

A video experiment: an original file, the settings with which to encode it and, after the encode, the produced file with its measurements.

```swift
struct EncodingExperiment: Identifiable, Codable
```

## Overview

It is the unit of work of Video experiments: it is created on its own or in a group with “Crea serie” (Create series), it is encoded, and then it is analyzed in Quality analysis. The experiments of a series share the same [`seriesID`](/CodecLab/en/encodingexperiment/#seriesid) and the bitrate of the trial encode from which the bitrate ladder was derived.

Files are found through bookmarks, so they stay reachable even if they are moved or renamed.

## Initializers

### <a id="init(source:settings:)" href="#init(source:settings:)">`init(source:settings:)`</a>

```swift
init(
    source: MediaLibraryItem,
    settings: EncodingSettings
)
```

Creates an experiment ready to be encoded.

#### Parameters

- `source`

  The original file, taken from the Library.

- `settings`

  The encoding settings.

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

The name of the original file, shown even if the file can no longer be reached.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

The bookmark of the original file.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

The creation date of the experiment.

### <a id="settings" href="#settings">`settings`</a>

```swift
var settings: EncodingSettings
```

The encoding settings.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus
```

The experiment's saved status.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
var outputFileName: String?
```

The name of the produced file, present after a successful encode.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

The bookmark of the produced file.

### <a id="outputinfo" href="#outputinfo">`outputInfo`</a>

```swift
var outputInfo: EncodingOutputInfo?
```

The measurements of the produced file.

### <a id="seriesid" href="#seriesid">`seriesID`</a>

```swift
var seriesID: UUID? = nil
```

The identifier shared by all the experiments created together by “Crea serie” (Create series); `nil` for those created individually.

### <a id="seriesreferencekbps" href="#seriesreferencekbps">`seriesReferenceKbps`</a>

```swift
var seriesReferenceKbps: Double? = nil
```

For the experiments of a series, the bitrate of the trial encode from which the bitrate ladder was derived (see [`ComplexityProbe`](/CodecLab/en/complexityprobe/)), in kb/s.

## See Also

### Experiments and encoding settings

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

- `struct` [`AudioExperiment`](/CodecLab/en/audioexperiment/)

  An audio experiment: only the audio track of a file, encoded in AAC at a certain bitrate.

- `enum` [`AudioEncoder`](/CodecLab/en/audioencoder/)

  The two AAC encoders that Audio experiments compares: FFmpeg's internal one and Apple's (AudioToolbox), the same one used by macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/en/audiooutputinfo/)

  The measurements of the .m4a file produced by an audio experiment: size, actual bitrate, duration and encoding time.
