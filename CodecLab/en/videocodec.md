---
title: "VideoCodec"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L11-L48"
---

The video codecs CodecLab can use: H.264 (also called AVC), the most widespread, and H.265 (HEVC), more recent and efficient.

```swift
enum VideoCodec: String, Codable, CaseIterable, Identifiable
```

## Overview

Each codec can be used in hardware (VideoToolbox) or in software (x264 for H.264, x265 for HEVC): the encoder's name for FFmpeg depends on both choices.

## Cases

### <a id="h264" href="#h264">`h264`</a>

```swift
case h264
```

H.264 / AVC.

### <a id="hevc" href="#hevc">`hevc`</a>

```swift
case hevc
```

H.265 / HEVC.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

The codec's identifier, saved in the JSON files.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

The codec's name shown to the user.

### <a id="profiles" href="#profiles">`profiles`</a>

```swift
var profiles: [VideoProfile] { get }
```

The profiles available for the codec, in the order in which they are offered.

## Methods

### <a id="encodername(using:)" href="#encodername(using:)">`encoderName(using:)`</a>

```swift
func encoderName(using backend: EncodingBackend) -> String
```

The name of the FFmpeg encoder for this codec.

#### Parameters

- `backend`

  Hardware (VideoToolbox) or software (x264, x265) encoding.

#### Returns

The value of the `-c:v` option, for example `libx264` or `hevc_videotoolbox`.

## See Also

### Experiments and encoding settings

- `struct` [`EncodingExperiment`](/CodecLab/en/encodingexperiment/)

  A video experiment: an original file, the settings with which to encode it and, after the encode, the produced file with its measurements.

- `struct` [`EncodingSettings`](/CodecLab/en/encodingsettings/)

  All the settings of a video encode: codec, profile, encoder, bitrate control, GOP, B-frames, audio and optional clip.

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
