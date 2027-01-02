---
title: "FFmpegProcessRunner"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L267-L415"
---

The running of FFmpeg and FFprobe as separate processes, with progress, pausing and cancelling.

```swift
enum FFmpegProcessRunner
```

## Overview

All of CodecLab's jobs go through here. The progress is read from the lines FFmpeg writes with the `-progress` option; pausing suspends the process, and cancelling terminates it.

## Type methods

### <a id="run(executableurl:arguments:durationseconds:processcontrol:onprogress:)" href="#run(executableurl:arguments:durationseconds:processcontrol:onprogress:)">`run(executableURL:arguments:durationSeconds:processControl:onProgress:)`</a>

```swift
static func run(
    executableURL: URL,
    arguments: [String],
    durationSeconds: Double? = nil,
    processControl: FFmpegProcessControl? = nil,
    onProgress: (@Sendable (Double) -> Void)? = nil
) async throws -> ProcessExecutionResult
```

Runs a program and collects its output, off the main thread.

stderr is written to a temporary file, because a full pipe would block FFmpeg. If the task is cancelled, the process is terminated.

#### Parameters

- `executableURL`

  The program to run.

- `arguments`

  The arguments.

- `durationSeconds`

  The duration of the video being processed, for computing the progress.

- `processControl`

  The control that allows the process to be suspended, resumed and terminated.

- `onProgress`

  Called with the progress (0–1), from a secondary thread. Requires the `-progress pipe:1` option and a duration.

#### Returns

The output of the process.

#### Throws

[`AppError`](/CodecLab/en/apperror/) with the last useful lines of stderr if the process ends with a non-zero code; `CancellationError` if the task was cancelled.

## See Also

### Encoding and external tools

- `struct` [`EncodingService`](/CodecLab/en/encodingservice/)

  The encoding of a video with FFmpeg, according to the settings of an experiment.

- `struct` [`AudioEncodingService`](/CodecLab/en/audioencodingservice/)

  The encoding of a file's audio track in AAC, in an .m4a file: it is the job of Audio experiments.

- `struct` [`EncodingServiceOutput`](/CodecLab/en/encodingserviceoutput/)

  The result of a successful video encode: the measurements of the produced file and, for software encodes, the QP of every frame.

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
