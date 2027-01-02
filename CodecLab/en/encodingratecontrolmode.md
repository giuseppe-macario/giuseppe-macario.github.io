---
title: "EncodingRateControlMode"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L135-L154"
---

The way the encoder decides how many bits to use.

```swift
enum EncodingRateControlMode: String, Codable, CaseIterable, Identifiable
```

## Overview

- **Bitrate**: an average bitrate is requested; it is the only mode available with VideoToolbox and the one used in the series, because it allows different encoders to be compared at the same bitrate.
- **CRF**: a constant quality is requested and the bitrate depends on the content (x264 and x265 only).
- **QP**: the quantization is fixed, with no adaptation; useful for studying the QP (x264 and x265 only).

## Cases

### <a id="bitrate" href="#bitrate">`bitrate`</a>

```swift
case bitrate
```

A target average bitrate (VideoToolbox's only mode).

### <a id="constantquality" href="#constantquality">`constantQuality`</a>

```swift
case constantQuality
```

Roughly constant perceived quality (CRF), software only.

### <a id="constantquantizer" href="#constantquantizer">`constantQuantizer`</a>

```swift
case constantQuantizer
```

Constant quantization (QP), software only.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

The identifier, saved in the JSON files.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

The description shown to the user.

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
