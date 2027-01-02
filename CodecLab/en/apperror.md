---
title: "AppError"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L8-L18"
---

An error with a message ready to be shown to the user, in Italian and without superfluous technical details.

```swift
nonisolated struct AppError: LocalizedError
```

## Initializers

### <a id="init(_:)" href="#init(_:)">`init(_:)`</a>

```swift
init(_ message: String)
```

Creates an error with the given message.

#### Parameters

- `message`

  The text shown to the user.

## Properties

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
let errorDescription: String?
```

The error message.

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

- `struct` [`FFprobeService`](/CodecLab/en/ffprobeservice/)

  The reading of a file's information with FFprobe: tracks, container, packets and frame types.

- `struct` [`MediaToolService`](/CodecLab/en/mediatoolservice/)

  The check, at launch, that the Mac has everything CodecLab needs.

- `struct` [`MediaToolStatus`](/CodecLab/en/mediatoolstatus/)

  The result of the tool check, shown in the System section: the versions of FFmpeg and FFprobe, the availability of the hardware encoders, of libvmaf and of Apple's AAC, with information about each.

- `enum` [`MediaToolPaths`](/CodecLab/en/mediatoolpaths/)

  Where CodecLab looks for FFmpeg and FFprobe: in the folder where Homebrew installs them on Macs with an Apple chip, `/opt/homebrew/bin`.

- `protocol` [`MediaServices`](/CodecLab/en/mediaservices/)

  The operations that run FFmpeg or FFprobe, used by [`AppViewModel`](/CodecLab/en/appviewmodel/) and [`JobFactory`](/CodecLab/en/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/en/ffmpegservices/)

  The real services, which run FFmpeg and FFprobe.
