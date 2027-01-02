---
title: "EncodingSettings"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L191-L346"
---

All the settings of a video encode: codec, profile, encoder, bitrate control, GOP, B-frames, audio and optional clip.

```swift
struct EncodingSettings: Codable, Equatable
```

## Overview

It is what you choose in Video experiments. The arguments passed to FFmpeg (see [`EncodingService`](/CodecLab/en/encodingservice/)) and the name of the curve on which the encode ends up in the charts derive from here: two experiments that differ only in bitrate are on the same curve.

## Properties

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec = .h264
```

The video codec.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend = .hardware
```

Hardware or software encoding.

### <a id="profile" href="#profile">`profile`</a>

```swift
var profile: VideoProfile = .high
```

The profile; it must be one of those in [`profiles`](/CodecLab/en/videocodec/#profiles).

### <a id="ratecontrolmode" href="#ratecontrolmode">`rateControlMode`</a>

```swift
var rateControlMode: EncodingRateControlMode = .bitrate
```

The chosen rate control mode; in hardware it is always [`bitrate`](/CodecLab/en/encodingratecontrolmode/#bitrate).

### <a id="crfvalue" href="#crfvalue">`crfValue`</a>

```swift
var crfValue: Int = 23
```

The CRF value (0–51), for [`constantQuality`](/CodecLab/en/encodingratecontrolmode/#constantquality).

### <a id="quantizervalue" href="#quantizervalue">`quantizerValue`</a>

```swift
var quantizerValue: Int = 23
```

The QP of the P frames (0–51), for [`constantQuantizer`](/CodecLab/en/encodingratecontrolmode/#constantquantizer).

### <a id="videobitratekbps" href="#videobitratekbps">`videoBitrateKbps`</a>

```swift
var videoBitrateKbps: Int = 1000
```

The target video bitrate, in kb/s, for [`bitrate`](/CodecLab/en/encodingratecontrolmode/#bitrate).

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
var gopSize: Int = 60
```

The maximum distance between two keyframes, in frames.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
var bFrameCount: Int = 3
```

The maximum number of consecutive B-frames; software only.

### <a id="audiomode" href="#audiomode">`audioMode`</a>

```swift
var audioMode: AudioEncodingMode = .passthrough
```

What to do with the audio track.

### <a id="audiobitratekbps" href="#audiobitratekbps">`audioBitrateKbps`</a>

```swift
var audioBitrateKbps: Int = 128
```

The audio bitrate, in kb/s, if the audio is re-encoded in AAC.

### <a id="clip" href="#clip">`clip`</a>

```swift
var clip: ClipRange? = nil
```

The part of the video to use; `nil` for the whole video.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
var twoPass: Bool? = nil
```

True if the encode is two-pass. CodecLab sets it on its own with [`withStandardPasses`](/CodecLab/en/encodingsettings/#withstandardpasses). It is optional, so experiments saved earlier can still be read (and stay single-pass, as they were encoded). It applies only if [`usesTwoPass`](/CodecLab/en/encodingsettings/#usestwopass).

### <a id="withstandardpasses" href="#withstandardpasses">`withStandardPasses`</a>

```swift
var withStandardPasses: EncodingSettings { get }
```

The same settings with the number of passes set by CodecLab: two passes for bitrate-based software encodes, one for all the others (VideoToolbox does only one, and CRF and QP have no bitrate to respect).

### <a id="normalized" href="#normalized">`normalized`</a>

```swift
var normalized: EncodingSettings { get }
```

The same settings with the values that do not affect the encode reset to their defaults.

Two experiments that produce the same file must turn out equal even if the form kept different hidden values: the CRF when encoding by bitrate, the bitrate when using CRF, the B-frames in hardware (VideoToolbox does not receive them) or the audio bitrate when the audio is copied. The number of passes stays as saved, because an experiment encoded in one pass really is different from one encoded in two; it is reset only where it does not apply (see [`usesTwoPass`](/CodecLab/en/encodingsettings/#usestwopass)).

### <a id="usestwopass" href="#usestwopass">`usesTwoPass`</a>

```swift
var usesTwoPass: Bool { get }
```

True if encoding is done in two passes: requested, in software and with bitrate control.

The first pass analyzes the whole video; the second distributes the bits already knowing where they are needed. Among other things, it avoids the very low-quality start of low-bitrate encodes.

### <a id="effectiveratecontrolmode" href="#effectiveratecontrolmode">`effectiveRateControlMode`</a>

```swift
var effectiveRateControlMode: EncodingRateControlMode { get }
```

The rate control mode actually used.

VideoToolbox uses only bitrate control: CRF and QP apply to the software encoders.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
var pixelFormat: String { get }
```

The pixel format of the encoded video: always 4:2:0, with 10 bits only for HEVC Main 10.

Fixing it avoids errors with 10-bit or 4:2:2/4:4:4 sources (for example, H.264 High does not accept 10 bits).

### <a id="analysispixelformat" href="#analysispixelformat">`analysisPixelFormat`</a>

```swift
var analysisPixelFormat: String { get }
```

The format in which original and encoded video are compared by libvmaf, which requires two inputs in the same format.

### <a id="codecdescription" href="#codecdescription">`codecDescription`</a>

```swift
var codecDescription: String { get }
```

Codec, profile and type of encoder, for example “H.264 · High · via software”.

### <a id="ratecontroldescription" href="#ratecontroldescription">`rateControlDescription`</a>

```swift
var rateControlDescription: String { get }
```

The rate control, for example “Bitrate obiettivo: 1000 kb/s” (Target bitrate) or “Controllo rate: CRF 23” (Rate control).

### <a id="structuredescription" href="#structuredescription">`structureDescription`</a>

```swift
var structureDescription: String { get }
```

GOP and B-frames, for example “GOP 60 · B-frame 3” (B-frames can be configured only in software).

### <a id="curveseriesname" href="#curveseriesname">`curveSeriesName`</a>

```swift
var curveSeriesName: String { get }
```

The name of the series in the charts: tests with the same name are on the same curve.

It includes everything except the value of bitrate, CRF or QP, which is what varies along the curve.

### <a id="curvekey" href="#curvekey">`curveKey`</a>

```swift
var curveKey: CurveKey { get }
```

The curve on which the encode ends up, as a structured value (see [`CurveKey`](/CodecLab/en/curvekey/)).

## Methods

### <a id="isequivalent(to:)" href="#isequivalent(to:)">`isEquivalent(to:)`</a>

```swift
func isEquivalent(to other: EncodingSettings) -> Bool
```

True if the two settings produce the same encode (see [`normalized`](/CodecLab/en/encodingsettings/#normalized)).

## Type methods

### <a id="comparisonorder(_:_:)" href="#comparisonorder(_:_:)">`comparisonOrder(_:_:)`</a>

```swift
static func comparisonOrder(
    _ first: (settings: EncodingSettings, measuredKbps: Double?),
    _ second: (settings: EncodingSettings, measuredKbps: Double?)
) -> Bool
```

True if the first encode should be listed before the second, in the order that puts the encodes to compare close together: by bitrate and, at equal bitrate, H.264 before HEVC and hardware before software.

The bitrate is the target for bitrate-based encodes (so the hardware/software pair with the same target stays close together even if the measured bitrates differ slightly), the measured one for CRF and QP.

#### Parameters

- `first`

  Settings and measured bitrate (in kb/s) of the first encode.

- `second`

  Settings and measured bitrate of the second.

## See Also

### Experiments and encoding settings

- `struct` [`EncodingExperiment`](/CodecLab/en/encodingexperiment/)

  A video experiment: an original file, the settings with which to encode it and, after the encode, the produced file with its measurements.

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
