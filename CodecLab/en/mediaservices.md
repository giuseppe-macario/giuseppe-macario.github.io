---
title: "MediaServices"
kind: protocol
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaServices.swift#L11-L60"
---

The operations that run FFmpeg or FFprobe, used by [`AppViewModel`](/CodecLab/en/appviewmodel/) and [`JobFactory`](/CodecLab/en/jobfactory/).

```swift
@MainActor
protocol MediaServices
```

## Overview

It exists for a single reason: to test the app's flows without starting FFmpeg. The real implementation ([`FFmpegServices`](/CodecLab/en/ffmpegservices/)) merely calls the services that do the work.

## Methods

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async throws -> MediaToolStatus
```

Checks FFmpeg, FFprobe and their components ([`MediaToolService`](/CodecLab/en/mediatoolservice/)).

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ url: URL) async throws -> FFprobeDocument
```

Format and tracks of a file ([`FFprobeService`](/CodecLab/en/ffprobeservice/)).

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

The bitrate (constant or variable) of each track, over the first 60 seconds.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ url: URL,
    processControl: FFmpegProcessControl
) async throws -> [String]
```

The type of every frame of the first video track.

### <a id="referencebitratekbps(_:start:duration:processcontrol:)" href="#referencebitratekbps(_:start:duration:processcontrol:)">`referenceBitrateKbps(_:start:duration:processControl:)`</a>

```swift
func referenceBitrateKbps(
    _ url: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl
) async throws -> Double
```

The bitrate of the trial encode, in kb/s ([`ComplexityProbe`](/CodecLab/en/complexityprobe/)).

### <a id="encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeVideo(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeVideo(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

The video encoding of an experiment ([`EncodingService`](/CodecLab/en/encodingservice/)).

### <a id="encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeAudio(_:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeAudio(
    _ experiment: AudioExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> (bookmark: Data, info: AudioOutputInfo)
```

The audio encoding of an audio experiment ([`AudioEncodingService`](/CodecLab/en/audioencodingservice/)).

### <a id="analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyzeQuality(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyzeQuality(
    experiment: EncodingExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onStage: (String) -> Void,
    onVMAFStarted: (_ isProgressDeterminate: Bool) -> Void,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> QualityAnalysisOutput
```

The quality analysis of an encoded experiment ([`QualityAnalysisService`](/CodecLab/en/qualityanalysisservice/)).

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

A frame as a PNG image.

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

- `struct` [`AppError`](/CodecLab/en/apperror/)

  An error with a message ready to be shown to the user, in Italian and without superfluous technical details.

- `struct` [`FFmpegServices`](/CodecLab/en/ffmpegservices/)

  The real services, which run FFmpeg and FFprobe.
