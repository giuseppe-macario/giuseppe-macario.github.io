---
title: "FFmpegProcessControl"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L523-L621"
---

The remote control of the running FFmpeg process: it allows it to be suspended, resumed and terminated.

```swift
nonisolated final class FFmpegProcessControl: @unchecked Sendable
```

## Overview

Commands received before the process starts are applied as soon as it starts. It is used both by the interface and by the thread that runs the process: access is protected by a lock.

## Properties

### <a id="ispauserequested" href="#ispauserequested">`isPauseRequested`</a>

```swift
var isPauseRequested: Bool { get }
```

True if a pause has been requested and not yet resumed, even with no process running.

## Methods

### <a id="install(_:)" href="#install(_:)">`install(_:)`</a>

```swift
func install(_ process: Process)
```

Attaches the process that has just started, applying a pause or cancellation already requested.

#### Parameters

- `process`

  The started process.

### <a id="clear(_:)" href="#clear(_:)">`clear(_:)`</a>

```swift
func clear(_ process: Process)
```

Detaches the finished process.

The requested pause remains valid: a job can run several processes one after another (for example, the two passes of an encode), and a pause requested while one is ending must be applied to the next, not lost.

#### Parameters

- `process`

  The finished process; if another has been attached in the meantime, nothing happens.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Suspends the process (SIGSTOP signal).

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Resumes the suspended process (SIGCONT signal).

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Terminates the process and prevents a process attached later from running.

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
