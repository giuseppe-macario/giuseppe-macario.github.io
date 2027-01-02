---
title: "MediaToolService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L62-L226"
---

The check, at launch, that the Mac has everything CodecLab needs.

```swift
struct MediaToolService
```

## Overview

It checks that FFmpeg and FFprobe exist and reads their versions, tries to encode a frame with the hardware encoders (they are always listed, but work only if the chip supports them) and looks for libvmaf and Apple's AAC encoder in FFmpeg's lists. The result appears in System and, if something essential is missing, in a warning at the top of every section.

## Methods

### <a id="check()" href="#check()">`check()`</a>

```swift
func check() async throws -> MediaToolStatus
```

Checks the tools: versions, hardware encoders, libvmaf and AudioToolbox AAC.

#### Returns

The status of each component.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if FFmpeg or FFprobe is missing or does not start.

## Type methods

### <a id="description(of:in:)" href="#description(of:in:)">`description(of:in:)`</a>

```swift
static func description(
    of name: String,
    in lines: [Substring]
) -> String?
```

The description of a component in an FFmpeg list; `nil` if the component is not there.

The lines look like " V....D h264_videotoolbox VideoToolbox H.264 Encoder (codec h264)" or " ... libvmaf VV->V Calculate the VMAF between two video streams.": the name is the second word; in filters, after the name, there is also the type of inputs and outputs ("VV->V").

#### Parameters

- `name`

  The name of the component, for example `libvmaf` or `aac_at`.

- `lines`

  The lines of the list.

### <a id="homebrewversion(of:)" href="#homebrewversion(of:)">`homebrewVersion(of:)`</a>

```swift
static func homebrewVersion(of package: String) -> String?
```

The version of a Homebrew package, from the name of its folder in /opt/homebrew/Cellar (the most recent, if there is more than one); `nil` if the package is not installed this way.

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
