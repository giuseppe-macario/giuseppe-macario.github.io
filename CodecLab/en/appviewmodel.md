---
title: "AppViewModel"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/AppViewModel.swift#L24-L778"
---

The meeting point between the interface and the rest of the app.

```swift
@MainActor
@Observable
final class AppViewModel
```

## Overview

The views read from here what they show and ask here for what they want to do: add a file, create an experiment or a series, start an encode or an analysis, delete something. [`AppViewModel`](/CodecLab/en/appviewmodel/) checks that the operation is possible, hands it to the right component and shows errors:

- [`ToolStatus`](/CodecLab/en/toolstatus/): FFmpeg, FFprobe and their components;
- [`LibraryStore`](/CodecLab/en/librarystore/): the original files;
- [`ExperimentRecords`](/CodecLab/en/experimentrecords/): experiments, analyses and audio experiments, with their saved files;
- [`JobQueue`](/CodecLab/en/jobqueue/) and [`JobFactory`](/CodecLab/en/jobfactory/): all the FFmpeg work, one job at a time.

The operations that run FFmpeg come from outside ([`MediaServices`](/CodecLab/en/mediaservices/)), as does the data folder: this way the tests can exercise the app's flows with a fake service, in a temporary folder.

## Initializers

### <a id="init(services:storagedirectory:partialfilejournal:observesapplication:)" href="#init(services:storagedirectory:partialfilejournal:observesapplication:)">`init(services:storageDirectory:partialFileJournal:observesApplication:)`</a>

```swift
init(
    services: any MediaServices = FFmpegServices(),
    storageDirectory: URL = StorageLocation.defaultDirectory,
    partialFileJournal: PartialFileJournal? = PartialFileJournal(),
    observesApplication: Bool = true
)
```

Loads the saved data and gets ready to manage the job queue.

If a data file cannot be read, or only in part, the problem is shown to the user (see [`loadReport()`](/CodecLab/en/jsonstore/#loadreport%28%29)); files from earlier versions are converted.

#### Parameters

- `services`

  The operations that run FFmpeg and FFprobe; in tests, a fake service.

- `storageDirectory`

  The data folder; in tests, a temporary folder.

- `partialFileJournal`

  The journal of partial files, for cleaning up after an interruption; `nil` in tests.

- `observesApplication`

  True to track the app quitting and becoming active again.

## Properties

### <a id="tools" href="#tools">`tools`</a>

```swift
let tools = ToolStatus()
```

The status of the tools: FFmpeg, FFprobe, hardware encoders, libvmaf.

### <a id="library" href="#library">`library`</a>

```swift
let library: LibraryStore
```

The Library of original files.

### <a id="records" href="#records">`records`</a>

```swift
let records: ExperimentRecords
```

Experiments, analyses and audio experiments.

### <a id="jobs" href="#jobs">`jobs`</a>

```swift
let jobs = JobQueue()
```

The queue of FFmpeg jobs, with the current job.

### <a id="libraryitems" href="#libraryitems">`libraryItems`</a>

```swift
var libraryItems: [MediaLibraryItem] { get }
```

The Library files, most recent first.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
var experiments: [EncodingExperiment] { get }
```

The video experiments, most recent first.

### <a id="qualityanalysisresults" href="#qualityanalysisresults">`qualityAnalysisResults`</a>

```swift
var qualityAnalysisResults: [VideoQualityAnalysisResult] { get }
```

The quality analyses, most recent first.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments: [AudioExperiment] { get }
```

The audio experiments, most recent first.

### <a id="inspecteditemid" href="#inspecteditemid">`inspectedItemID`</a>

```swift
private(set) var inspectedItemID: UUID?
```

The selected Library item.

### <a id="inspectedurl" href="#inspectedurl">`inspectedURL`</a>

```swift
private(set) var inspectedURL: URL?
```

The current location of the selected file.

### <a id="probedocument" href="#probedocument">`probeDocument`</a>

```swift
private(set) var probeDocument: FFprobeDocument?
```

The information about the selected file, read with FFprobe.

### <a id="isinspectingmedia" href="#isinspectingmedia">`isInspectingMedia`</a>

```swift
private(set) var isInspectingMedia = false
```

True while a file's information is being read.

### <a id="sourceanalysisresult" href="#sourceanalysisresult">`sourceAnalysisResult`</a>

```swift
var sourceAnalysisResult: SourceAnalysisResult? { get }
```

The I/P/B frame scan of the selected file, if it is still valid.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement? { get }
```

The trial encode of the selected file, if it is still valid.

### <a id="isanalyzingsource" href="#isanalyzingsource">`isAnalyzingSource`</a>

```swift
var isAnalyzingSource: Bool { get }
```

True if the analysis of the selected file is running or queued.

### <a id="sourceanalysisjob" href="#sourceanalysisjob">`sourceAnalysisJob`</a>

```swift
var sourceAnalysisJob: ActiveJob? { get }
```

The analysis of the selected file, if it is the current job.

### <a id="isestimatingcomplexity" href="#isestimatingcomplexity">`isEstimatingComplexity`</a>

```swift
var isEstimatingComplexity: Bool { get }
```

True while a series is choosing its bitrates with the trial encode.

### <a id="focusedsourceid" href="#focusedsourceid">`focusedSourceID`</a>

```swift
var focusedSourceID: UUID?
```

The original file last chosen in Quality analysis or in Report: the two sections share it, so moving from one to the other keeps the same file.

### <a id="isfileimporterpresented" href="#isfileimporterpresented">`isFileImporterPresented`</a>

```swift
var isFileImporterPresented = false
```

True while the window for adding a file to the Library is open: it is opened by the Library button and by the command Archivio › Aggiungi file… (File › Add file…, ⌘O).

### <a id="canaddfiles" href="#canaddfiles">`canAddFiles`</a>

```swift
var canAddFiles: Bool { get }
```

True if a file can be added: FFmpeg and FFprobe are needed, and no other file must be being read.

### <a id="searchtext" href="#searchtext">`searchText`</a>

```swift
var searchText = ""
```

The sentence typed in the search: it stays when you move to another section and come back.

### <a id="searchfilter" href="#searchfilter">`searchFilter`</a>

```swift
var searchFilter: ExperimentSearchFilter?
```

The filter derived from the sentence; `nil` before the first search or if the sentence was not understood.

### <a id="searchwasrewritten" href="#searchwasrewritten">`searchWasRewritten`</a>

```swift
var searchWasRewritten = false
```

True if the filter comes from an Apple Intelligence rephrasing: in that case the filter is shown below the search, written as a sentence.

### <a id="experimentsmissingsource" href="#experimentsmissingsource">`experimentsMissingSource`</a>

```swift
private(set) var experimentsMissingSource: Set<UUID> = []
```

The experiments whose original file can no longer be reached (deleted, or on a disconnected disk). Updated by [`refreshFileAvailability()`](/CodecLab/en/appviewmodel/#refreshfileavailability%28%29).

### <a id="experimentsmissingoutput" href="#experimentsmissingoutput">`experimentsMissingOutput`</a>

```swift
private(set) var experimentsMissingOutput: Set<UUID> = []
```

The experiments whose encoded file can no longer be reached.

### <a id="errormessage" href="#errormessage">`errorMessage`</a>

```swift
var errorMessage: String?
```

The error message shown in the alert: it stays until the user closes it.

## Methods

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async
```

Checks FFmpeg, FFprobe and their components and updates the tool status.

If FFmpeg or FFprobe is missing, the error is shown to the user.

### <a id="inspectmedia(at:)" href="#inspectmedia(at:)">`inspectMedia(at:)`</a>

```swift
@discardableResult
func inspectMedia(at url: URL) async -> Bool
```

Reads a file's information and selects it, adding it to the Library if it is not already there.

The file's saved analyses are shown only if the file has not changed since then.

#### Parameters

- `url`

  The file.

#### Returns

True if the information was read; if there was an error, it has already been shown.

### <a id="analyzesource()" href="#analyzesource()">`analyzeSource()`</a>

```swift
func analyzeSource()
```

Queues the analysis of the selected original video: I/P/B frames and trial encode.

The analysis reads the whole video and runs a trial encode: it goes through the queue, so it does not slow down the encodes (distorting their times) and can be paused or cancelled.

### <a id="bitrateanalysis(of:streams:)" href="#bitrateanalysis(of:streams:)">`bitrateAnalysis(of:streams:)`</a>

```swift
func bitrateAnalysis(
    of url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

The bitrate analysis (constant or variable) of a file's tracks, over the first 60 seconds.

It is a short read of the packets, with no decoding: it does not go through the queue.

### <a id="openlibraryitem(_:)" href="#openlibraryitem(_:)">`openLibraryItem(_:)`</a>

```swift
func openLibraryItem(_ item: MediaLibraryItem) async throws -> Bool
```

Opens a Library item and reads its information.

#### Parameters

- `item`

  The item.

#### Returns

True if the information was read.

#### Throws

[`fileNotReachable(name:)`](/CodecLab/en/medialibraryerror/#filenotreachable%28name:%29) if the file can no longer be reached.

### <a id="dependents(oflibraryitem:)" href="#dependents(oflibraryitem:)">`dependents(ofLibraryItem:)`</a>

```swift
func dependents(ofLibraryItem id: UUID) -> LibraryItemDependents
```

Counts the experiments and analyses that depend on a Library file.

### <a id="removefromlibrary(id:)" href="#removefromlibrary(id:)">`removeFromLibrary(id:)`</a>

```swift
func removeFromLibrary(id: UUID)
```

Removes a file from the Library together with its video and audio experiments and their analyses.

Library, experiments, analyses and audio experiments are saved together, or not at all. Encoded files go to the Trash; the original file is not touched. If an encode or analysis of one of the file's experiments is running, the removal is refused with a message; the analysis of the file itself, if running, is cancelled.

#### Parameters

- `id`

  The Library item.

### <a id="probelibraryitem(_:)" href="#probelibraryitem(_:)">`probeLibraryItem(_:)`</a>

```swift
func probeLibraryItem(_ id: UUID) async -> FFprobeDocument?
```

Reads a Library file's information again with FFprobe, for the report.

#### Returns

The information, or `nil` if the file cannot be reached or read. No error is shown: the report is written anyway, with the saved data.

### <a id="filefingerprint(of:)" href="#filefingerprint(of:)">`fileFingerprint(of:)`</a>

```swift
func fileFingerprint(of id: UUID) -> FileFingerprint?
```

The current fingerprint of a Library file, to know whether the saved analyses still describe it.

### <a id="refreshfileavailability()" href="#refreshfileavailability()">`refreshFileAvailability()`</a>

```swift
func refreshFileAvailability()
```

Checks which experiments have lost their original or encoded file.

It runs at launch, when returning to the app, when opening Video experiments or Analysis, and at the end of every job. Bookmarks are resolved without mounting disks or showing windows: a routine check must not block the app on a network disk.

### <a id="missingfilesdescription(for:)" href="#missingfilesdescription(for:)">`missingFilesDescription(for:)`</a>

```swift
func missingFilesDescription(for experimentID: UUID) -> String?
```

The description of an experiment's missing files, shown next to the disabled buttons.

### <a id="createexperiment(sourceid:settings:)" href="#createexperiment(sourceid:settings:)">`createExperiment(sourceID:settings:)`</a>

```swift
func createExperiment(
    sourceID: UUID,
    settings: EncodingSettings
)
```

Creates a video experiment, ready to be encoded.

An experiment equivalent to an existing one (same file, same settings that matter, see [`normalized`](/CodecLab/en/encodingsettings/#normalized)) would give the same result and is not created.

### <a id="enqueueencoding(experimentid:outputurl:)" href="#enqueueencoding(experimentid:outputurl:)">`enqueueEncoding(experimentID:outputURL:)`</a>

```swift
@discardableResult
func enqueueEncoding(
    experimentID: UUID,
    outputURL: URL
) -> Bool
```

Queues the encoding of an experiment to the chosen file.

The destination cannot be an original file, another experiment's file or the destination of another queued encode: the encode would replace it.

#### Returns

True if the encode was queued; otherwise the reason is shown.

### <a id="enqueuequalityanalysis(experimentid:)" href="#enqueuequalityanalysis(experimentid:)">`enqueueQualityAnalysis(experimentID:)`</a>

```swift
func enqueueQualityAnalysis(experimentID: UUID)
```

Queues the quality analysis of an experiment (even behind a queued encode of it).

### <a id="createcomparisonseries(sourceid:base:outputfolder:)" href="#createcomparisonseries(sourceid:base:outputfolder:)">`createComparisonSeries(sourceID:base:outputFolder:)`</a>

```swift
func createComparisonSeries(
    sourceID: UUID,
    base: EncodingSettings,
    outputFolder: URL
)
```

Queues the hardware / software comparison series for the chosen codec.

The series job runs the trial encode ([`ComplexityProbe`](/CodecLab/en/complexityprobe/)) that measures how difficult the video is, chooses the four bitrates of [`ComparisonSeries`](/CodecLab/en/comparisonseries/), creates the experiments and queues encodes and analyses (see [`JobFactory`](/CodecLab/en/jobfactory/)).

#### Parameters

- `sourceID`

  The original file, in the Library.

- `base`

  The starting settings (encoder, GOP, audio, clip…).

- `outputFolder`

  The folder in which to save the videos, with automatic names.

### <a id="seriesmembers(of:)" href="#seriesmembers(of:)">`seriesMembers(of:)`</a>

```swift
func seriesMembers(of id: UUID) -> [EncodingExperiment]
```

The experiments of the same series as the given one, including it.

### <a id="removeexperiments(ids:)" href="#removeexperiments(ids:)">`removeExperiments(ids:)`</a>

```swift
@discardableResult
func removeExperiments(ids: Set<UUID>) -> Bool
```

Deletes video experiments, their analyses and their queued jobs, and moves the encoded videos to the Trash.

Experiments and analyses are deleted together, or not at all.

#### Returns

True if they were deleted; false if one is being processed or if saving failed (in which case the error is shown).

### <a id="latestqualityanalysis(for:)" href="#latestqualityanalysis(for:)">`latestQualityAnalysis(for:)`</a>

```swift
func latestQualityAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

The most recent analysis of an experiment.

### <a id="framespersecond(of:)" href="#framespersecond(of:)">`framesPerSecond(of:)`</a>

```swift
func framesPerSecond(of result: VideoQualityAnalysisResult) -> Double?
```

The frame rate of the encoded video: the one read during the analysis or, for analyses that did not record it, the compared frames divided by the duration of the video.

### <a id="framedetails(for:)" href="#framedetails(for:)">`frameDetails(for:)`</a>

```swift
func frameDetails(for result: VideoQualityAnalysisResult) async -> FrameDetails
```

Reads the per-frame values of an analysis and the QP of its encode, off the main thread.

### <a id="audiooutputurl(of:)" href="#audiooutputurl(of:)">`audioOutputURL(of:)`</a>

```swift
func audioOutputURL(of experimentID: UUID) -> URL?
```

The location of an audio experiment's .m4a file, for listening to it.

#### Returns

The file, or `nil` if it cannot be reached (the error is shown).

### <a id="audiosourceurl(of:)" href="#audiosourceurl(of:)">`audioSourceURL(of:)`</a>

```swift
func audioSourceURL(of experimentID: UUID) -> URL?
```

The location of an audio experiment's original file, for listening to it.

#### Returns

The file, or `nil` if it cannot be reached (the error is shown).

### <a id="frameimages(for:index:)" href="#frameimages(for:index:)">`frameImages(for:index:)`</a>

```swift
func frameImages(
    for result: VideoQualityAnalysisResult,
    index: Int
) async -> (original: Data, encoded: Data)?
```

Extracts the same frame from the original and from the encoded video, as PNG images.

It is a short decode, requested by the user and awaited immediately: it does not go through the queue.

#### Returns

The two images, or `nil` if a file cannot be reached (the error is shown).

### <a id="removequalityanalysisresult(id:)" href="#removequalityanalysisresult(id:)">`removeQualityAnalysisResult(id:)`</a>

```swift
func removeQualityAnalysisResult(id: UUID)
```

Deletes an analysis, with its per-frame values.

### <a id="createaudioseries(sourceid:clip:outputfolder:)" href="#createaudioseries(sourceid:clip:outputfolder:)">`createAudioSeries(sourceID:clip:outputFolder:)`</a>

```swift
func createAudioSeries(
    sourceID: UUID,
    clip: ClipRange?,
    outputFolder: URL
)
```

Creates an audio series and queues its encodes.

The first audio track of the file, or of the clip, is encoded with every available AAC encoder at the bitrates of [`seriesBitratesKbps`](/CodecLab/en/audioexperiment/#seriesbitrateskbps). Combinations that already exist (same file, encoder, bitrate and clip) are not repeated.

#### Parameters

- `sourceID`

  The original file, in the Library.

- `clip`

  The part of the file to encode; `nil` for the whole file.

- `outputFolder`

  The folder in which to save the .m4a files, with automatic names.

### <a id="removeaudioexperiments(ids:)" href="#removeaudioexperiments(ids:)">`removeAudioExperiments(ids:)`</a>

```swift
@discardableResult
func removeAudioExperiments(ids: Set<UUID>) -> Bool
```

Deletes audio experiments and their queued jobs, and moves the .m4a files to the Trash.

#### Returns

True if they were deleted; false if one is being processed or if saving failed (in which case the error is shown).

### <a id="dismisserror()" href="#dismisserror()">`dismissError()`</a>

```swift
func dismissError()
```

Closes the error message.

### <a id="report(_:context:)" href="#report(_:context:)">`report(_:context:)`</a>

```swift
func report(
    _ error: Error,
    context: String? = nil
)
```

Shows an error to the user. If there is already a message, the new one is appended to it.

#### Parameters

- `error`

  The error.

- `context`

  What failed, placed before the description of the error.

## Structure <a id="libraryitemdependents" href="#libraryitemdependents">`LibraryItemDependents`</a>

```swift
struct LibraryItemDependents
```

How many experiments and analyses depend on a Library file.

Used to ask for confirmation before removing a file: removing it also deletes this data, and the message says exactly what will disappear.

## Properties of LibraryItemDependents

### <a id="libraryitemdependents/videoexperiments" href="#libraryitemdependents/videoexperiments">`videoExperiments`</a>

```swift
var videoExperiments = 0
```

The number of video experiments.

### <a id="libraryitemdependents/audioexperiments" href="#libraryitemdependents/audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments = 0
```

The number of audio experiments.

### <a id="libraryitemdependents/analyses" href="#libraryitemdependents/analyses">`analyses`</a>

```swift
var analyses = 0
```

The number of quality analyses.

### <a id="libraryitemdependents/isempty" href="#libraryitemdependents/isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

True if nothing depends on the file and it can be removed without asking for confirmation.

### <a id="libraryitemdependents/description" href="#libraryitemdependents/description">`description`</a>

```swift
var description: String { get }
```

The list for the confirmation message, for example “15 video experiments, 10 audio experiments and 12 analyses”.

## Structure <a id="framedetails" href="#framedetails">`FrameDetails`</a>

```swift
struct FrameDetails
```

The per-frame values of an analysis, read from their file, and the per-frame QP.

## Properties of FrameDetails

### <a id="framedetails/frames" href="#framedetails/frames">`frames`</a>

```swift
let frames: AnalysisFrameData?
```

VMAF, sizes and types of the frames; `nil` if the file is missing.

### <a id="framedetails/quantization" href="#framedetails/quantization">`quantization`</a>

```swift
let quantization: [FrameQuantizationSample]
```

The per-frame QP; empty for VideoToolbox.

## See Also

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

- `enum` [`ContentSection`](/CodecLab/en/contentsection/)

  The sections listed in the sidebar, in the order in which you work.

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).
