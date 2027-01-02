---
title: "FFprobeService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FFprobeService.swift#L12-L180"
---

The reading of a file's information with FFprobe: tracks, container, packets and frame types.

```swift
struct FFprobeService: Sendable
```

## Overview

It is used every time CodecLab needs to know something about a file: when it is added to the Library, when an encoded file is measured, when the frames are scanned. The CBR/VBR analysis of the bitrate is in an extension, in the file BitrateAnalysis.swift.

## Methods

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ mediaURL: URL) async throws -> FFprobeDocument
```

Reads the format and the tracks of a file.

#### Parameters

- `mediaURL`

  The file to examine.

#### Returns

The information returned by FFprobe.

#### Throws

An error if FFprobe cannot read the file.

### <a id="countvideoframes(_:processcontrol:)" href="#countvideoframes(_:processcontrol:)">`countVideoFrames(_:processControl:)`</a>

```swift
func countVideoFrames(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> Int?
```

Counts the frames of the first video track by decoding them all: slow, but exact.

#### Parameters

- `mediaURL`

  The file to examine.

- `processControl`

  The control of the job, for pausing and cancelling; `nil` outside the queue.

#### Returns

The number of frames, or `nil` if FFprobe does not return it.

#### Throws

An error if FFprobe cannot read the file.

### <a id="frametypesummary(_:processcontrol:)" href="#frametypesummary(_:processcontrol:)">`frameTypeSummary(_:processControl:)`</a>

```swift
func frameTypeSummary(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> VideoFrameTypeSummary
```

Counts the I, P and B frames of the first video track.

#### Parameters

- `mediaURL`

  The file to examine.

- `processControl`

  The control of the job, for pausing and cancelling; `nil` outside the queue.

#### Returns

How many frames of each type there are.

#### Throws

An error if FFprobe cannot read the file.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [String]
```

The type of every frame of the first video track, in display order.

It requires decoding the video: it is slow for long files.

#### Parameters

- `mediaURL`

  The file to examine.

- `processControl`

  The control of the job, for pausing and cancelling; `nil` outside the queue.

#### Returns

"I", "P" or "B" for each frame; "?" for unknown types.

#### Throws

An error if FFprobe cannot read the file.

### <a id="framesizes(_:processcontrol:)" href="#framesizes(_:processcontrol:)">`frameSizes(_:processControl:)`</a>

```swift
func frameSizes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [Int]
```

The size of every frame of the first video track, in display order.

It reads only the packets, without decoding the video: it is fast even for long files and works with any encoder, including VideoToolbox.

#### Parameters

- `mediaURL`

  The file to examine.

- `processControl`

  The control of the job, for pausing and cancelling; `nil` outside the queue.

#### Returns

The size of every frame, in bytes.

#### Throws

An error if FFprobe cannot read the file.

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ mediaURL: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

Analyzes the bitrate of the first 60 seconds of every audio and video track.

#### Parameters

- `mediaURL`

  The file to analyze.

- `streams`

  The tracks of the file, read by [`probe(_:)`](/CodecLab/en/ffprobeservice/#probe%28_:%29).

#### Returns

The analysis of every audio and video track, by track index.

#### Throws

An error if FFprobe cannot read the packets.

## Type methods

### <a id="sizesindisplayorder(_:)" href="#sizesindisplayorder(_:)">`sizesInDisplayOrder(_:)`</a>

```swift
static func sizesInDisplayOrder(_ packets: [(presentationTime: Double?, sizeBytes: Int)]) -> [Int]
```

Puts the packet sizes in display order.

With B-frames the packets are saved in decoding order, which differs from display order: they are sorted by presentation time. If any packet lacks the time, the order of the file is kept.

#### Parameters

- `packets`

  Presentation time (in seconds) and size of each packet, in file order.

#### Returns

The sizes, in display order.

### <a id="decodejson(_:from:)" href="#decodejson(_:from:)">`decodeJSON(_:from:)`</a>

```swift
static func decodeJSON<T: Decodable>(
    _ type: T.Type,
    from result: ProcessExecutionResult
) throws -> T
```

Decodes FFprobe's JSON output.

#### Parameters

- `type`

  The type to decode.

- `result`

  The output of the process.

#### Returns

The decoded value.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if the JSON is not valid.

### <a id="mpegaudiomode(codecname:framesizes:)" href="#mpegaudiomode(codecname:framesizes:)">`mpegAudioMode(codecName:frameSizes:)`</a>

```swift
static func mpegAudioMode(
    codecName: String,
    frameSizes: [Int64]
) -> StreamBitrateMode?
```

The bitrate mode of an MP1, MP2 or MP3 track, from the sizes of its frames.

The size of an MPEG Audio frame depends on the bitrate, the sample rate and an optional padding unit (1 byte for Layer II and III, 4 for Layer I), which the encoder adds to some frames to keep the bitrate exact. So, at constant bitrate, the sizes differ by at most that unit; if they differ by more, the bitrate changes.

#### Parameters

- `codecName`

  The codec according to FFprobe ("mp1", "mp2", "mp3"…).

- `frameSizes`

  The packet sizes, in bytes (one packet per frame).

#### Returns

CBR or VBR; `nil` if the codec is not MPEG Audio or there are too few frames.

## See Also

### Encoding and external tools

- `struct` [`EncodingService`](/CodecLab/en/encodingservice/)

  The encoding of a video with FFmpeg, according to the settings of an experiment.

- `struct` [`AudioEncodingService`](/CodecLab/en/audioencodingservice/)

  The encoding of a file's audio track in AAC, in an .m4a file: it is the job of Audio experiments.

- `struct` [`EncodingServiceOutput`](/CodecLab/en/encodingserviceoutput/)

  The result of a successful video encode: the measurements of the produced file and, for software encodes, the QP of every frame.

- `enum` [`FFmpegProcessRunner`](/CodecLab/en/ffmpegprocessrunner/)

  The running of FFmpeg and FFprobe as separate processes, with progress, pausing and cancelling.

- `class` [`FFmpegProcessControl`](/CodecLab/en/ffmpegprocesscontrol/)

  The remote control of the running FFmpeg process: it allows it to be suspended, resumed and terminated.

- `struct` [`ProcessExecutionResult`](/CodecLab/en/processexecutionresult/)

  What a finished process wrote (output and error messages) and its exit code.

- `struct` [`MediaToolService`](/CodecLab/en/mediatoolservice/)

  The check, at launch, that the Mac has everything CodecLab needs.

- `struct` [`MediaToolStatus`](/CodecLab/en/mediatoolstatus/)

  The result of the tool check, shown in the System section: the versions of FFmpeg and FFprobe, the availability of the hardware encoders, of libvmaf and of Apple's AAC, with information about each.

- `enum` [`MediaToolPaths`](/CodecLab/en/mediatoolpaths/)

  Where CodecLab looks for FFmpeg and FFprobe: in the folder where Homebrew installs them on Macs with an Apple chip, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/en/apperror/)

  An error with a message ready to be shown to the user, in Italian and without superfluous technical details.

- `protocol` [`MediaServices`](/CodecLab/en/mediaservices/)

  The operations that run FFmpeg or FFprobe, used by [`AppViewModel`](/CodecLab/en/appviewmodel/) and [`JobFactory`](/CodecLab/en/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/en/ffmpegservices/)

  The real services, which run FFmpeg and FFprobe.
