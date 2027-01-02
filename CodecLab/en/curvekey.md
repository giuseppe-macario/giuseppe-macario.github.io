---
title: "CurveKey"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L356-L399"
---

The identity of a quality/bitrate curve: everything that distinguishes a configuration, except the value of bitrate, CRF or QP that varies along the curve.

```swift
struct CurveKey: Hashable, Comparable
```

## Overview

It groups the points of the charts, pairs the curves of the BD-rate and indexes the ranking. It is separate from the displayed name ([`curveSeriesName`](/CodecLab/en/encodingsettings/#curveseriesname)): changing or translating a text of the interface does not change the groupings.

## Initializers

### <a id="init(_:)" href="#init(_:)">`init(_:)`</a>

```swift
init(_ settings: EncodingSettings)
```

The key of the given settings.

## Properties

### <a id="codec" href="#codec">`codec`</a>

```swift
let codec: VideoCodec
```

The codec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: VideoProfile
```

The profile.

### <a id="backend" href="#backend">`backend`</a>

```swift
let backend: EncodingBackend
```

Hardware or software encoding.

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
let gopSize: Int
```

The maximum distance between two keyframes.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
let bFrameCount: Int?
```

The B-frames; `nil` in hardware, where they are not configured.

### <a id="ratecontrol" href="#ratecontrol">`rateControl`</a>

```swift
let rateControl: EncodingRateControlMode
```

The rate control actually used.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
let twoPass: Bool
```

True for two-pass encodes.

## Type methods

### <a id="&lt;(lhs:rhs:)" href="#%3C(lhs:rhs:)">`<(lhs:rhs:)`</a>

```swift
static func < (lhs: CurveKey, rhs: CurveKey) -> Bool
```

True if the first curve should be listed before the second: by codec, profile, encoder, GOP, B-frames and rate control.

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
