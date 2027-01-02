---
title: "EncodingServiceOutput"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L9-L18"
---

The result of a successful video encode: the measurements of the produced file and, for software encodes, the QP of every frame.

```swift
struct EncodingServiceOutput
```

## Properties

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
let outputFileName: String
```

The name of the produced file.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
let outputBookmarkData: Data
```

The bookmark of the produced file.

### <a id="outputinfo" href="#outputinfo">`outputInfo`</a>

```swift
let outputInfo: EncodingOutputInfo
```

The measurements of the produced file.

### <a id="framequantization" href="#framequantization">`frameQuantization`</a>

```swift
var frameQuantization: [FrameQuantizationSample] = []
```

The QP of every frame, only for software encodes; empty for VideoToolbox.

## See Also

### Encoding and external tools

- `struct` [`EncodingService`](/CodecLab/en/encodingservice/)

  The encoding of a video with FFmpeg, according to the settings of an experiment.

- `struct` [`AudioEncodingService`](/CodecLab/en/audioencodingservice/)

  The encoding of a file's audio track in AAC, in an .m4a file: it is the job of Audio experiments.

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
