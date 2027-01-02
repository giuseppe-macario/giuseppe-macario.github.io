---
title: "JobContext"
description: "What the queue gives the running job: a way to report stage and progress, control of the FFmpeg process and a stopwatch that excludes pauses."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L111-L120"
---

What the queue makes available to the running job: a way to report stage and progress, the control of the FFmpeg process (with which the queue can pause or terminate it) and the stopwatch, which excludes pauses.

```swift
struct JobContext
```

## Properties

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

The description of the job: the job can update its stage and progress.

### <a id="control" href="#control">`control`</a>

```swift
let control: FFmpegProcessControl
```

The control to pass to FFmpeg, for pausing and cancelling.

### <a id="elapsedduration" href="#elapsedduration">`elapsedDuration`</a>

```swift
let elapsedDuration: () -> TimeInterval
```

Returns the working time elapsed, excluding pauses.

### <a id="onprogress" href="#onprogress">`onProgress`</a>

```swift
let onProgress: @Sendable (Double) -> Void
```

Updates the progress; it can be called from any thread.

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

- `struct` [`JobProgressView`](/CodecLab/en/jobprogressview/)

  The progress of the current job (encode, analysis, audio encode, analysis of an original or preparation of a series), with the buttons to pause or cancel it.

- `class` [`JobFactory`](/CodecLab/en/jobfactory/)

  The preparation of the queue's jobs: it is the queue's [`prepare`](/CodecLab/en/jobqueue/#prepare) function.

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
