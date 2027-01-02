---
title: "ExperimentRecords"
description: "The experiments and their results, saved in JSON files: encodes, quality analyses and audio experiments, plus the per-frame values (FrameDataStore)."
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ExperimentRecords.swift#L14-L481"
---

The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).

```swift
@MainActor
@Observable
final class ExperimentRecords
```

## Overview

Changes that touch several lists (deleting experiments with their analyses, replacing outdated analyses after a re-encode) go through [`commit(experiments:analyses:audio:libraryItems:)`](/CodecLab/en/experimentrecords/#commit%28experiments:analyses:audio:libraryitems:%29), which saves everything or nothing.

## Initializers

### <a id="init(directory:library:)" href="#init(directory:library:)">`init(directory:library:)`</a>

```swift
init(
    directory: URL,
    library: LibraryStore
)
```

Creates the lists, empty: their content is read with [`load()`](/CodecLab/en/experimentrecords/#load%28%29).

#### Parameters

- `directory`

  The data folder.

- `library`

  The Library, which is saved together with the experiments when a file is removed.

## Properties

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
private(set) var experiments: [EncodingExperiment] = []
```

The video experiments, most recent first.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
private(set) var analyses: [VideoQualityAnalysisResult] = []
```

The quality analyses, most recent first.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
private(set) var audioExperiments: [AudioExperiment] = []
```

The audio experiments, most recent first.

### <a id="experimentstore" href="#experimentstore">`experimentStore`</a>

```swift
let experimentStore: JSONStore<EncodingExperiment>
```

The video experiments file.

### <a id="analysisstore" href="#analysisstore">`analysisStore`</a>

```swift
let analysisStore: JSONStore<VideoQualityAnalysisResult>
```

The analyses file.

### <a id="audiostore" href="#audiostore">`audioStore`</a>

```swift
let audioStore: JSONStore<AudioExperiment>
```

The audio experiments file.

### <a id="framedata" href="#framedata">`frameData`</a>

```swift
let frameData: FrameDataStore
```

The per-frame values, in separate files.

### <a id="canrecordencodings" href="#canrecordencodings">`canRecordEncodings`</a>

```swift
var canRecordEncodings: Bool { get }
```

True if the results of a video encode can be saved: experiments and analyses are not read-only.

This is checked before starting an encode, because the encode replaces the destination file: if the result could not then be saved, the experiment would describe a file that no longer exists.

### <a id="canrecordaudioencodings" href="#canrecordaudioencodings">`canRecordAudioEncodings`</a>

```swift
var canRecordAudioEncodings: Bool { get }
```

True if the results of an audio encode can be saved.

## Methods

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> [String]
```

Reads the saved lists and converts those from earlier versions.

Earlier versions saved the per-frame values inside the lists: they are moved to their own files and the lists are rewritten in the current format, which is much smaller.

#### Returns

The warnings to show, if something was not read or converted.

### <a id="experiment(_:)" href="#experiment(_:)">`experiment(_:)`</a>

```swift
func experiment(_ id: UUID) -> EncodingExperiment?
```

The video experiment with the given identifier.

### <a id="audioexperiment(_:)" href="#audioexperiment(_:)">`audioExperiment(_:)`</a>

```swift
func audioExperiment(_ id: UUID) -> AudioExperiment?
```

The audio experiment with the given identifier.

### <a id="latestanalysis(for:)" href="#latestanalysis(for:)">`latestAnalysis(for:)`</a>

```swift
func latestAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

The most recent analysis of an experiment.

### <a id="commit(experiments:analyses:audio:libraryitems:)" href="#commit(experiments:analyses:audio:libraryitems:)">`commit(experiments:analyses:audio:libraryItems:)`</a>

```swift
func commit(
    experiments newExperiments: [EncodingExperiment]? = nil,
    analyses newAnalyses: [VideoQualityAnalysisResult]? = nil,
    audio newAudio: [AudioExperiment]? = nil,
    libraryItems newLibrary: [MediaLibraryItem]? = nil
) throws
```

Saves the given lists together and adopts them only if all the saves succeed.

Lists that are not given stay as they are. If a save fails, those already done are undone and the error is rethrown.

#### Parameters

- `newExperiments`

  The new list of video experiments, if it changes.

- `newAnalyses`

  The new list of analyses, if it changes.

- `newAudio`

  The new list of audio experiments, if it changes.

- `newLibrary`

  The new Library list, if that changes too.

### <a id="updateexperiment(_:_:)" href="#updateexperiment(_:_:)">`updateExperiment(_:_:)`</a>

```swift
func updateExperiment(
    _ id: UUID,
    _ change: (inout EncodingExperiment) -> Void
) throws
```

Modifies a video experiment and saves. If the experiment no longer exists, it does nothing.

### <a id="updateaudioexperiment(_:_:)" href="#updateaudioexperiment(_:_:)">`updateAudioExperiment(_:_:)`</a>

```swift
func updateAudioExperiment(
    _ id: UUID,
    _ change: (inout AudioExperiment) -> Void
) throws
```

Modifies an audio experiment and saves. If the experiment no longer exists, it does nothing.

### <a id="addanalysis(_:)" href="#addanalysis(_:)">`addAnalysis(_:)`</a>

```swift
func addAnalysis(_ output: QualityAnalysisOutput) throws
```

Adds an analysis that has just finished, with its per-frame values.

### <a id="recordencoding(_:for:)" href="#recordencoding(_:for:)">`recordEncoding(_:for:)`</a>

```swift
@discardableResult
func recordEncoding(
    _ output: EncodingServiceOutput,
    for experimentID: UUID
) throws -> Int
```

Records a successful encode: the file produced, its measurements and the per-frame QP.

The experiment's previous analyses are deleted in the same transaction: they measured another file, and showing them as current would be wrong.

#### Returns

The number of analyses deleted.

### <a id="discardoutput(ofexperiment:)" href="#discardoutput(ofexperiment:)">`discardOutput(ofExperiment:)`</a>

```swift
func discardOutput(ofExperiment id: UUID) throws
```

Discards what the experiment recorded about its produced file, when that file has been replaced by a new encode whose result could not be recorded.

The experiment goes back to “Errore” (Error), with no measurements, analyses or QP: showing them would describe a different file. The bookmark stays: it points to the same path, now occupied by the new file, which is therefore not assigned as a destination to other experiments.

### <a id="discardoutput(ofaudioexperiment:)" href="#discardoutput(ofaudioexperiment:)">`discardOutput(ofAudioExperiment:)`</a>

```swift
func discardOutput(ofAudioExperiment id: UUID) throws
```

Like [`discardOutput(ofExperiment:)`](/CodecLab/en/experimentrecords/#discardoutput%28ofexperiment:%29), for an audio experiment.

### <a id="sourceurl(ofexperiment:)" href="#sourceurl(ofexperiment:)">`sourceURL(ofExperiment:)`</a>

```swift
func sourceURL(ofExperiment id: UUID) throws -> URL
```

The current location of a video experiment's original file; saves the updated bookmark.

### <a id="outputurl(ofexperiment:)" href="#outputurl(ofexperiment:)">`outputURL(ofExperiment:)`</a>

```swift
func outputURL(ofExperiment id: UUID) throws -> URL
```

The current location of an experiment's encoded video; saves the updated bookmark.

### <a id="outputurl(ofaudioexperiment:)" href="#outputurl(ofaudioexperiment:)">`outputURL(ofAudioExperiment:)`</a>

```swift
func outputURL(ofAudioExperiment id: UUID) throws -> URL
```

The current location of an audio experiment's .m4a file; saves the updated bookmark.

### <a id="sourceurl(ofaudioexperiment:)" href="#sourceurl(ofaudioexperiment:)">`sourceURL(ofAudioExperiment:)`</a>

```swift
func sourceURL(ofAudioExperiment id: UUID) throws -> URL
```

The current location of an audio experiment's original file; saves the updated bookmark.

### <a id="destinationconflict(_:forexperiment:reserved:)" href="#destinationconflict(_:forexperiment:reserved:)">`destinationConflict(_:forExperiment:reserved:)`</a>

```swift
func destinationConflict(
    _ url: URL,
    forExperiment experimentID: UUID,
    reserved: [URL]
) -> String?
```

Why a file cannot be the destination of an experiment's encode; `nil` if it can.

An encode replaces the destination file if it already exists: it must never be an original Library file, nor the file produced by another experiment, nor a file that another queued encode is about to produce. The originals of the experiments are always Library files.

#### Parameters

- `url`

  The proposed destination.

- `experimentID`

  The experiment to encode: its previous file can be replaced.

- `reserved`

  The destinations of the queued jobs and of the current one, from other experiments.

### <a id="isfileinuse(_:excluding:)" href="#isfileinuse(_:excluding:)">`isFileInUse(_:excluding:)`</a>

```swift
func isFileInUse(
    _ url: URL,
    excluding excludedIDs: Set<UUID>
) -> Bool
```

True if a file is used by an item other than those given: an original in the Library or another experiment's file.

Before moving a deleted experiment's file to the Trash, this checks that nothing else uses it, so as not to take another experiment's file away from it.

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

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.
