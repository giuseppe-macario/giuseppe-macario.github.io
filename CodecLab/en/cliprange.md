---
title: "ClipRange"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L163-L181"
---

The part of the file to use in the experiments: a start and a duration, in seconds.

```swift
struct ClipRange: Codable, Equatable, Hashable
```

## Overview

Encoding and analyzing 10–20 representative seconds is much faster than working on the whole file, and it is usually enough to compare configurations. The same clip is also used by the quality analysis, so that the same images are compared.

## Properties

### <a id="startseconds" href="#startseconds">`startSeconds`</a>

```swift
var startSeconds: Double = 0
```

The start of the clip, in seconds from the beginning of the file.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double = 20
```

The duration of the clip, in seconds.

### <a id="inputarguments" href="#inputarguments">`inputArguments`</a>

```swift
var inputArguments: [String] { get }
```

The FFmpeg arguments to put before `-i`.

Reading starts at [`startSeconds`](/CodecLab/en/cliprange/#startseconds) with frame accuracy, because the video is decoded, and lasts [`durationSeconds`](/CodecLab/en/cliprange/#durationseconds).

### <a id="description" href="#description">`description`</a>

```swift
var description: String { get }
```

The description shown to the user, for example “Spezzone da 30 s, durata 20 s” (Clip from 30 s, duration 20 s).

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
