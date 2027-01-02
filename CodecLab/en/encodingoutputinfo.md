---
title: "EncodingOutputInfo"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L36-L49"
---

The measurements of the video produced by a successful encode: file size, duration, actual bitrate and time taken.

```swift
struct EncodingOutputInfo: Codable, Equatable
```

## Overview

The actual bitrate may differ from the requested one: it is the one that counts in the charts and in the report. The per-frame QP of software encodes is not here but in a separate file, read only when needed (see [`FrameDataStore`](/CodecLab/en/framedatastore/)).

## Properties

### <a id="filesizebytes" href="#filesizebytes">`fileSizeBytes`</a>

```swift
var fileSizeBytes: Int64?
```

The file size, in bytes.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

The duration of the produced video, in seconds.

### <a id="encodingdurationseconds" href="#encodingdurationseconds">`encodingDurationSeconds`</a>

```swift
var encodingDurationSeconds: Double?
```

The time taken by the encode, in seconds, excluding pauses.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
var videoBitrateBitsPerSecond: Int64?
```

The actual bitrate of the video track, in bits per second.

### <a id="audiobitratebitspersecond" href="#audiobitratebitspersecond">`audioBitrateBitsPerSecond`</a>

```swift
var audioBitrateBitsPerSecond: Int64?
```

The actual bitrate of the audio track, in bits per second.

### <a id="totalbitratebitspersecond" href="#totalbitratebitspersecond">`totalBitrateBitsPerSecond`</a>

```swift
var totalBitrateBitsPerSecond: Int64?
```

The overall bitrate of the file, in bits per second.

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

- `struct` [`AudioExperiment`](/CodecLab/en/audioexperiment/)

  An audio experiment: only the audio track of a file, encoded in AAC at a certain bitrate.

- `enum` [`AudioEncoder`](/CodecLab/en/audioencoder/)

  The two AAC encoders that Audio experiments compares: FFmpeg's internal one and Apple's (AudioToolbox), the same one used by macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/en/audiooutputinfo/)

  The measurements of the .m4a file produced by an audio experiment: size, actual bitrate, duration and encoding time.
