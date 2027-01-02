---
title: "SeriesRequest"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L68-L75"
---

What is needed to prepare a series when its job reaches the head of the queue.

```swift
struct SeriesRequest: Equatable
```

## Properties

### <a id="sourceid" href="#sourceid">`sourceID`</a>

```swift
let sourceID: UUID
```

The original file, in the Library.

### <a id="base" href="#base">`base`</a>

```swift
let base: EncodingSettings
```

The starting settings (codec, profile, GOP, audio, clip…), copied at the click.

### <a id="outputfolder" href="#outputfolder">`outputFolder`</a>

```swift
let outputFolder: URL
```

The folder in which to save the videos, with automatic names.

## See Also

### The job queue

- `class` [`JobQueue`](/CodecLab/en/jobqueue/)

  The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

- `class` [`ActiveJob`](/CodecLab/en/activejob/)

  The job running right now: an encode, a quality analysis, an audio encode, the analysis of an original video or the preparation of a series.

- `struct` [`QueuedJob`](/CodecLab/en/queuedjob/)

  A job waiting in the queue: it starts when those before it have finished.

- `struct` [`PreparedJob`](/CodecLab/en/preparedjob/)

  A job ready to start: how to show it to the user and what to run.

- `struct` [`JobContext`](/CodecLab/en/jobcontext/)

  What the queue makes available to the running job: a way to report stage and progress, the control of the FFmpeg process (with which the queue can pause or terminate it) and the stopwatch, which excludes pauses.

- `struct` [`JobProgressView`](/CodecLab/en/jobprogressview/)

  The progress of the current job (encode, analysis, audio encode, analysis of an original or preparation of a series), with the buttons to pause or cancel it.

- `class` [`JobFactory`](/CodecLab/en/jobfactory/)

  The preparation of the queue's jobs: it is the queue's [`prepare`](/CodecLab/en/jobqueue/#prepare) function.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
