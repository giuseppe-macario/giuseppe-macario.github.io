---
title: "MediaToolStatus"
description: "The result of the tool check: the versions of FFmpeg and FFprobe and the availability of the hardware encoders, of libvmaf and of Apple's AAC."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L34-L54"
---

The result of the tool check, shown in the System section: the versions of FFmpeg and FFprobe, the availability of the hardware encoders, of libvmaf and of Apple's AAC, with information about each.

```swift
struct MediaToolStatus: Sendable
```

## Properties

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
let ffmpegVersion: String
```

The first line of `ffmpeg -version`.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
let ffprobeVersion: String
```

The first line of `ffprobe -version`.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
let isH264HardwareEncoderAvailable: Bool
```

True if VideoToolbox encodes in H.264 on this Mac.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
let isHEVCHardwareEncoderAvailable: Bool
```

True if VideoToolbox encodes in HEVC on this Mac.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
let isLibVMAFAvailable: Bool
```

True if FFmpeg includes libvmaf, needed for quality analysis.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
let isAppleAACAvailable: Bool
```

True if FFmpeg includes the AudioToolbox AAC encoder (`aac_at`).

### <a id="h264encoderdetail" href="#h264encoderdetail">`h264EncoderDetail`</a>

```swift
var h264EncoderDetail: String? = nil
```

The information shown below each entry in System, such as the version for FFmpeg: name and description of the encoder according to FFmpeg, libvmaf version and model used.

### <a id="hevcencoderdetail" href="#hevcencoderdetail">`hevcEncoderDetail`</a>

```swift
var hevcEncoderDetail: String? = nil
```

### <a id="libvmafdetail" href="#libvmafdetail">`libVMAFDetail`</a>

```swift
var libVMAFDetail: String? = nil
```

### <a id="appleaacdetail" href="#appleaacdetail">`appleAACDetail`</a>

```swift
var appleAACDetail: String? = nil
```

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

- `enum` [`MediaToolPaths`](/CodecLab/en/mediatoolpaths/)

  Where CodecLab looks for FFmpeg and FFprobe: in the folder where Homebrew installs them on Macs with an Apple chip, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/en/apperror/)

  An error with a message ready to be shown to the user, in Italian and without superfluous technical details.

- `protocol` [`MediaServices`](/CodecLab/en/mediaservices/)

  The operations that run FFmpeg or FFprobe, used by [`AppViewModel`](/CodecLab/en/appviewmodel/) and [`JobFactory`](/CodecLab/en/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/en/ffmpegservices/)

  The real services, which run FFmpeg and FFprobe.
