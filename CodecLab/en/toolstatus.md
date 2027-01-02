---
title: "ToolStatus"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ToolStatus.swift#L11-L75"
---

What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

```swift
@MainActor
@Observable
final class ToolStatus
```

## Overview

It is updated with [`check(using:)`](/CodecLab/en/toolstatus/#check%28using:%29) when the window opens; the System section shows it and the other sections consult it to enable or disable buttons.

## Properties

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
private(set) var ffmpegVersion: String?
```

The FFmpeg version; `nil` if it was not found.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
private(set) var ffprobeVersion: String?
```

The FFprobe version; `nil` if it was not found.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
private(set) var isH264HardwareEncoderAvailable: Bool?
```

True if VideoToolbox encodes in H.264; `nil` before the check.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
private(set) var isHEVCHardwareEncoderAvailable: Bool?
```

True if VideoToolbox encodes in HEVC; `nil` before the check.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
private(set) var isLibVMAFAvailable: Bool?
```

True if FFmpeg includes libvmaf; `nil` before the check.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
private(set) var isAppleAACAvailable: Bool?
```

True if FFmpeg includes the AudioToolbox AAC encoder; `nil` before the check.

### <a id="details" href="#details">`details`</a>

```swift
private(set) var details: [String: String] = [:]
```

The information below the System entries ("h264", "hevc", "libvmaf", "aac_at"): encoder according to FFmpeg, libvmaf version and models used.

### <a id="ischecking" href="#ischecking">`isChecking`</a>

```swift
private(set) var isChecking = false
```

True while the tools are being checked.

### <a id="haschecked" href="#haschecked">`hasChecked`</a>

```swift
private(set) var hasChecked = false
```

True after the first check of the tools, successful or not.

### <a id="aretoolsavailable" href="#aretoolsavailable">`areToolsAvailable`</a>

```swift
var areToolsAvailable: Bool { get }
```

True if FFmpeg and FFprobe were found: without them you can neither import nor encode.

## Methods

### <a id="check(using:)" href="#check(using:)">`check(using:)`</a>

```swift
func check(using services: any MediaServices) async throws
```

Checks FFmpeg, FFprobe and their components.

#### Parameters

- `services`

  The services that run the check.

#### Throws

The check's error, if FFmpeg or FFprobe is missing; the status is updated anyway.

## See Also

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

- `enum` [`ContentSection`](/CodecLab/en/contentsection/)

  The sections listed in the sidebar, in the order in which you work.

- `class` [`AppViewModel`](/CodecLab/en/appviewmodel/)

  The meeting point between the interface and the rest of the app.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).
