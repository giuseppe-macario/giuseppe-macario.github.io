---
title: "Bookmark"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L134-L169"
---

The creation and resolution of bookmarks: references to a file that macOS can find even if the file is moved or renamed.

```swift
enum Bookmark
```

## Overview

CodecLab does not copy videos, which can be very large: it remembers their location with a bookmark. When macOS reports a bookmark as stale, it is regenerated and saved again. The app does not use the sandbox, so ordinary bookmarks are enough.

## Type methods

### <a id="create(for:)" href="#create(for:)">`create(for:)`</a>

```swift
static func create(for url: URL) throws -> Data
```

Creates the bookmark of a file.

#### Parameters

- `url`

  The file.

#### Returns

The bookmark's data, to be saved.

#### Throws

An error if the file does not exist or is not accessible.

### <a id="resolve(_:filename:quietly:)" href="#resolve(_:filename:quietly:)">`resolve(_:fileName:quietly:)`</a>

```swift
static func resolve(
    _ data: inout Data,
    fileName: String,
    quietly: Bool = false
) throws -> URL
```

Resolves a bookmark and checks that the file exists.

#### Parameters

- `data`

  The bookmark. If it is stale it is replaced by a new one, which the caller must save.

- `fileName`

  The name of the file, used in the error message.

- `quietly`

  True for routine checks (for example, when returning to the app): it does not mount network or external disks and does not show windows. A file on an unmounted disk counts as unreachable until the user actually opens it.

#### Returns

The current location of the file.

#### Throws

[`fileNotReachable(name:)`](/CodecLab/en/medialibraryerror/#filenotreachable%28name:%29) if the file cannot be reached.

## See Also

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

- `struct` [`VideoSummary`](/CodecLab/en/videosummary/)

  The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

- `enum` [`MediaLibraryError`](/CodecLab/en/medialibraryerror/)

  The errors concerning the files of the Library and of the experiments, with an understandable message: for example, an original file moved to a disk that is not connected.

- `enum` [`FileIdentity`](/CodecLab/en/fileidentity/)

  The comparison between two files: it tells whether two locations point to the same file on disk.

- `struct` [`FFprobeDocument`](/CodecLab/en/ffprobedocument/)

  The information about a file read by FFprobe: the tracks it contains and the container.

- `struct` [`FFprobeStream`](/CodecLab/en/ffprobestream/)

  A track of the file (video, audio or other), as described by FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/en/ffprobeformat/)

  The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/en/streambitrateanalysis/)

  The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).
