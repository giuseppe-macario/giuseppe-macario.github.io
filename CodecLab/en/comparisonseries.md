---
title: "ComparisonSeries"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L445-L545"
---

The eight encodes of “Crea serie” (Create series): the same codec in hardware and in software, at the same four bitrates.

```swift
enum ComparisonSeries
```

## Overview

It is the quickest way to compare the two encoders: four points per encoder are enough to draw two quality/bitrate curves and compute the BD-rate. The bitrates are not fixed but adapt to the video: a trial encode (see [`ComplexityProbe`](/CodecLab/en/complexityprobe/)) measures how hard it is to compress, and the series uses half, the same, double and four times that value, without exceeding the bitrate of the original.

## Type properties

### <a id="referencemultipliers" href="#referencemultipliers">`referenceMultipliers`</a>

```swift
static let referenceMultipliers = [0.5, 1, 2, 4]
```

The four points relative to the reference bitrate of the trial encode (see [`ComplexityProbe`](/CodecLab/en/complexityprobe/)): half, equal, double and four times.

The trial measures how hard the video is to compress, but at CRF 23 the quality, measured with VMAF, is still average (about 70 with a CIF video upscaled to 1080p): two more doublings are needed to reach the point where the curve flattens, which is the most useful thing to see. This way the ladder goes from poor to high quality, whether the video is almost still or full of motion.

## Type methods

### <a id="bitrateskbps(referencekbps:sourcebitratekbps:)" href="#bitrateskbps(referencekbps:sourcebitratekbps:)">`bitratesKbps(referenceKbps:sourceBitrateKbps:)`</a>

```swift
static func bitratesKbps(
    referenceKbps: Double,
    sourceBitrateKbps: Double?
) -> [Int]
```

The four bitrates of the series, derived from the reference bitrate of the trial encode.

If the highest exceeds the bitrate of the original, the ladder is lowered in proportion: beyond that value there is no quality to recover. The values are rounded to two significant digits, with a minimum of 10 kb/s, and each is at least 1.8 times the previous one.

The bitrate of the original is a limit that is never exceeded: if the 10 kb/s minimum and the distance between the points would push the ladder higher, the ladder is rebuilt from the top (the bitrate of the original, then each point at most 1/1.8 of the next), even at the cost of going below 10 kb/s. With extremely light originals some points may coincide: they are merged, and the series has fewer than four bitrates.

#### Parameters

- `referenceKbps`

  The bitrate of the trial encode, in kb/s.

- `sourceBitrateKbps`

  The video bitrate of the original, in kb/s, if known and if the original is compressed.

#### Returns

Up to four distinct, increasing bitrates, in kb/s.

### <a id="settings(from:bitrateskbps:)" href="#settings(from:bitrateskbps:)">`settings(from:bitratesKbps:)`</a>

```swift
static func settings(
    from base: EncodingSettings,
    bitratesKbps: [Int]
) -> [EncodingSettings]
```

The eight settings of the series.

Codec and profile are the starting ones; control is by bitrate, the only one that also works in hardware, with two passes in software.

#### Parameters

- `base`

  The starting settings (codec, profile, GOP, B-frames, audio, clip…).

- `bitratesKbps`

  The bitrates of the series, in kb/s.

#### Returns

First the hardware encodes, then the software ones, in bitrate order.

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
