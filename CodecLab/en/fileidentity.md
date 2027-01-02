---
title: "FileIdentity"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L179-L192"
---

The comparison between two files: it tells whether two locations point to the same file on disk.

```swift
enum FileIdentity
```

## Overview

It is used to prevent an encode from overwriting an original file or another experiment's file. If both files exist, the file system identifiers are compared (so links and capital letters on disks that do not distinguish them are also taken into account); otherwise the paths are compared, ignoring case, as a precaution.

## Type methods

### <a id="issamefile(_:_:)" href="#issamefile(_:_:)">`isSameFile(_:_:)`</a>

```swift
static func isSameFile(
    _ first: URL,
    _ second: URL
) -> Bool
```

True if the two locations point to the same file.

## See Also

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

- `struct` [`VideoSummary`](/CodecLab/en/videosummary/)

  The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

- `enum` [`Bookmark`](/CodecLab/en/bookmark/)

  The creation and resolution of bookmarks: references to a file that macOS can find even if the file is moved or renamed.

- `enum` [`MediaLibraryError`](/CodecLab/en/medialibraryerror/)

  The errors concerning the files of the Library and of the experiments, with an understandable message: for example, an original file moved to a disk that is not connected.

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
