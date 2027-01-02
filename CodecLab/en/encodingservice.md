---
title: "EncodingService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L42-L375"
---

The encoding of a video with FFmpeg, according to the settings of an experiment.

```swift
struct EncodingService
```

## Overview

It translates [`EncodingSettings`](/CodecLab/en/encodingsettings/) into FFmpeg arguments (encoder, profile, bitrate control, GOP, B-frames, audio, clip), runs the two passes when needed, first writes a partial file that becomes final only if the encode succeeds, and finally measures the produced file with FFprobe. For x264 and x265 it also collects the QP of every frame from their logs.

## Methods

### <a id="encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encode(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encode(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

Encodes the video according to the settings and measures the produced file.

#### Parameters

- `settings`

  The encoding settings.

- `sourceURL`

  The original file.

- `outputURL`

  The destination.

- `processControl`

  The control for pausing and cancelling.

- `elapsedDuration`

  Returns the working time elapsed, excluding pauses. The saved encoding time is only that of the FFmpeg processes that encode: the reads with FFprobe before and after do not count, because they would distort the comparison between encoders.

- `onProgress`

  Called with the progress (0–1), from a secondary thread.

#### Returns

The name, the bookmark and the measurements of the produced file.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if the original has no video, if the audio cannot be copied or if FFmpeg fails; `CancellationError` if the encode is cancelled.

## Type methods

### <a id="partialurl(for:)" href="#partialurl(for:)">`partialURL(for:)`</a>

```swift
static func partialURL(for outputURL: URL) -> URL
```

The file FFmpeg writes to during the encode, hidden in the same folder as the destination.

It becomes the final file only if the encode succeeds: an error or a cancellation therefore does not touch any previous result.

#### Parameters

- `outputURL`

  The destination of the encode.

#### Returns

For example `.video.mp4.partial` next to `video.mp4`.

### <a id="moveintoplace(_:to:)" href="#moveintoplace(_:to:)">`moveIntoPlace(_:to:)`</a>

```swift
static func moveIntoPlace(
    _ partialURL: URL,
    to outputURL: URL
) throws
```

Puts the temporary file of a successful encode in place of the destination.

#### Parameters

- `partialURL`

  The temporary file.

- `outputURL`

  The destination, which is replaced if it already exists.

#### Throws

An error if the move fails.

### <a id="arguments(settings:sourceurl:destinationurl:csvurl:twopass:)" href="#arguments(settings:sourceurl:destinationurl:csvurl:twopass:)">`arguments(settings:sourceURL:destinationURL:csvURL:twoPass:)`</a>

```swift
static func arguments(
    settings: EncodingSettings,
    sourceURL: URL,
    destinationURL: URL,
    csvURL: URL?,
    twoPass: TwoPass? = nil
) -> [String]
```

The FFmpeg arguments for a video encode.

#### Parameters

- `settings`

  The encoding settings.

- `sourceURL`

  The original file.

- `destinationURL`

  The file to write (the temporary one).

- `csvURL`

  Where libx265 must write the per-frame QP; `nil` for the other encoders.

- `twoPass`

  The pass, for two-pass encodes; `nil` for single-pass ones.

#### Returns

The arguments, in the order required by FFmpeg.

## Structure <a id="twopass" href="#twopass">`TwoPass`</a>

```swift
struct TwoPass
```

One pass of a two-pass encode (software encoders only, bitrate control).

## Properties of TwoPass

### <a id="twopass/number" href="#twopass/number">`number`</a>

```swift
let number: Int
```

1: analyzes the video and writes the statistics; 2: encodes using them.

### <a id="twopass/statsurl" href="#twopass/statsurl">`statsURL`</a>

```swift
let statsURL: URL
```

The statistics file: for x264, the prefix of its files; for x265, the file itself.

## See Also

### Encoding and external tools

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

- `struct` [`FFprobeService`](/CodecLab/en/ffprobeservice/)

  The reading of a file's information with FFprobe: tracks, container, packets and frame types.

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
