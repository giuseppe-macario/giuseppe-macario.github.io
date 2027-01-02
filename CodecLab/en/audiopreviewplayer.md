---
title: "AudioPreviewPlayer"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AudioPreviewPlayer.swift#L16-L114"
---

Plays the .m4a files of the audio experiments and the original files, one at a time.

```swift
@MainActor
@Observable
final class AudioPreviewPlayer
```

## Overview

Measurements tell how much a track weighs; listening tells how it sounds. Starting a file stops the current one, so you can compare the original and the various bitrates by switching between them. Of the original, only the encoded clip is played, if the series uses one. Playback stops on its own at the end.

It uses AVPlayer, which also reads the audio track of video files. Formats that AVFoundation cannot play (for example, some MKV files) are reported with an error.

## Properties

### <a id="playing" href="#playing">`playing`</a>

```swift
private(set) var playing: Track?
```

The file being played; `nil` if nothing is playing.

### <a id="loading" href="#loading">`loading`</a>

```swift
private(set) var loading: Track?
```

The file being opened; `nil` if none is being opened.

## Methods

### <a id="play(_:url:clip:)" href="#play(_:url:clip:)">`play(_:url:clip:)`</a>

```swift
func play(
    _ track: Track,
    url: URL,
    clip: ClipRange? = nil
) async throws
```

Plays a file, stopping the current one.

#### Parameters

- `track`

  What is listened to.

- `url`

  The file.

- `clip`

  The clip to listen to; `nil` for the whole file.

#### Throws

An error if the file does not open or has no audio that AVFoundation can play.

### <a id="stop()" href="#stop()">`stop()`</a>

```swift
func stop()
```

Stops playback, or the opening of a file, if any.

## Enumeration <a id="track" href="#track">`Track`</a>

```swift
enum Track: Hashable
```

What is being listened to.

## Cases of Track

### <a id="track/encoded(_:)" href="#track/encoded(_:)">`encoded(_:)`</a>

```swift
case encoded(UUID)
```

The encoded file of an audio experiment.

### <a id="track/original(_:)" href="#track/original(_:)">`original(_:)`</a>

```swift
case original(String)
```

The original of a group of experiments (same file and same clip).

## See Also

### Window sections

- `struct` [`SystemView`](/CodecLab/en/systemview/)

  The System section, the first one you see: what is on the Mac and what CodecLab needs.

- `struct` [`LibraryView`](/CodecLab/en/libraryview/)

  The Library section: the original files to work on.

- `struct` [`SourceDetailView`](/CodecLab/en/sourcedetailview/)

  The details of the file selected in the Library: container, tracks, bitrate and analysis of the original video.

- `struct` [`MediaDetailsView`](/CodecLab/en/mediadetailsview/)

  The information about a file's container and tracks, with the bitrate analysis (constant or variable).

- `struct` [`ExperimentsView`](/CodecLab/en/experimentsview/)

  The Video experiments section: where encodes are prepared and launched.

- `struct` [`AnalysisView`](/CodecLab/en/analysisview/)

  The Quality analysis section: where the results of the analyses are read and the encodes are compared.

- `struct` [`AudioView`](/CodecLab/en/audioview/)

  The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

- `struct` [`ReportView`](/CodecLab/en/reportview/)

  The Reports section: the end point of the work on a file.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).
