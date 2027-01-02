---
title: "FFprobeStream"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L88-L239"
---

A track of the file (video, audio or other), as described by FFprobe.

```swift
struct FFprobeStream: Decodable, Sendable
```

## Overview

Many fields exist for only one type of track: for example, the resolution for video, the sample rate for audio. The Library shows them in the file's details, and the report uses them to describe the original.

## Properties

### <a id="index" href="#index">`index`</a>

```swift
let index: Int?
```

The position of the track in the container.

### <a id="codecname" href="#codecname">`codecName`</a>

```swift
let codecName: String?
```

The short name of the codec, for example "h264", "aac" or "rawvideo".

### <a id="codeclongname" href="#codeclongname">`codecLongName`</a>

```swift
let codecLongName: String?
```

The descriptive name of the codec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: String?
```

The codec's profile, for example "High" or "Main 10".

### <a id="codectype" href="#codectype">`codecType`</a>

```swift
let codecType: String?
```

The type of track: "video", "audio", "subtitle", "data"…

### <a id="width" href="#width">`width`</a>

```swift
let width: Int?
```

The width of the video, in pixels.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int?
```

The height of the video, in pixels.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
let pixelFormat: String?
```

The pixel format, for example "yuv420p" or "yuv420p10le".

### <a id="framerateaverage" href="#framerateaverage">`frameRateAverage`</a>

```swift
let frameRateAverage: String?
```

The average frame rate, as a fraction (for example "30000/1001").

### <a id="frameratereal" href="#frameratereal">`frameRateReal`</a>

```swift
let frameRateReal: String?
```

The base frame rate, as a fraction: used if the average one is not known.

### <a id="sampleformat" href="#sampleformat">`sampleFormat`</a>

```swift
let sampleFormat: String?
```

The format of the audio samples, for example "fltp".

### <a id="samplerate" href="#samplerate">`sampleRate`</a>

```swift
let sampleRate: String?
```

The sample rate, in Hz.

### <a id="channels" href="#channels">`channels`</a>

```swift
let channels: Int?
```

The number of audio channels.

### <a id="channellayout" href="#channellayout">`channelLayout`</a>

```swift
let channelLayout: String?
```

The channel layout, for example "stereo".

### <a id="bitsperrawsample" href="#bitsperrawsample">`bitsPerRawSample`</a>

```swift
let bitsPerRawSample: String?
```

The bit depth of the samples, if declared.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

The bitrate of the track, in bits per second.

### <a id="framecount" href="#framecount">`frameCount`</a>

```swift
let frameCount: String?
```

The number of frames declared by the container.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

The track's metadata (language, encoder name…).

### <a id="disposition" href="#disposition">`disposition`</a>

```swift
let disposition: [String: Int]?
```

The track's properties, for example "attached_pic" for cover art.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

The bitrate of the track, in bits per second.

### <a id="isattachedpicture" href="#isattachedpicture">`isAttachedPicture`</a>

```swift
var isAttachedPicture: Bool { get }
```

The cover art of an audio file (MP3, M4A…) appears as a video track with a single frame.

### <a id="isuncompressedvideo" href="#isuncompressedvideo">`isUncompressedVideo`</a>

```swift
var isUncompressedVideo: Bool { get }
```

Uncompressed video (for example, .y4m files): every frame is saved in full, all have the same size and are independent (type I).

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
var isUncompressed: Bool { get }
```

Uncompressed track (video as above, or PCM audio): the bitrate is constant by definition.

### <a id="sampleratehz" href="#sampleratehz">`sampleRateHz`</a>

```swift
var sampleRateHz: Int? { get }
```

The sample rate, in Hz.

### <a id="pixelformatbitdepth" href="#pixelformatbitdepth">`pixelFormatBitDepth`</a>

```swift
var pixelFormatBitDepth: Int? { get }
```

The bit depth of the video, from the explicit field or, in its absence, from the pixel format.

Returns `nil` for formats it cannot recognize.

### <a id="framerate" href="#framerate">`frameRate`</a>

```swift
var frameRate: Double? { get }
```

The frame rate: the average one or, if not known, the base one.

### <a id="codecdisplayname" href="#codecdisplayname">`codecDisplayName`</a>

```swift
var codecDisplayName: String { get }
```

The codec's name shown to the user, with the correct capitals: FFprobe writes it in lowercase ("h264", "vp9"), here it becomes "H.264 / AVC", "VP9". Used in the Library and in the report.

## See Also

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

- `struct` [`VideoSummary`](/CodecLab/en/videosummary/)

  The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

- `enum` [`Bookmark`](/CodecLab/en/bookmark/)

  The creation and resolution of bookmarks: references to a file that macOS can find even if the file is moved or renamed.

- `enum` [`MediaLibraryError`](/CodecLab/en/medialibraryerror/)

  The errors concerning the files of the Library and of the experiments, with an understandable message: for example, an original file moved to a disk that is not connected.

- `enum` [`FileIdentity`](/CodecLab/en/fileidentity/)

  The comparison between two files: it tells whether two locations point to the same file on disk.

- `struct` [`FFprobeDocument`](/CodecLab/en/ffprobedocument/)

  The information about a file read by FFprobe: the tracks it contains and the container.

- `struct` [`FFprobeFormat`](/CodecLab/en/ffprobeformat/)

  The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/en/streambitrateanalysis/)

  The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).
