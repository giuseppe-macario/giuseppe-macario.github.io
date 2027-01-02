---
title: "PreparedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L99-L106"
---

A job ready to start: how to show it to the user and what to run.

```swift
struct PreparedJob
```

## Overview

[`JobFactory`](/CodecLab/en/jobfactory/) prepares it when the job reaches the head of the queue. The [`work`](/CodecLab/en/preparedjob/#work) function runs FFmpeg, saves the result and handles errors and cancellation on its own; the partial file, if any, is deleted when the job is cancelled or the app is closed.

## Properties

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

The description of the job, shown while it runs.

### <a id="partialfileurl" href="#partialfileurl">`partialFileURL`</a>

```swift
var partialFileURL: URL? = nil
```

The temporary file to delete if the app closes during the job.

### <a id="work" href="#work">`work`</a>

```swift
let work: @MainActor (JobContext) async -> Void
```

The work to run.

## See Also

### The job queue

- `class` [`JobQueue`](/CodecLab/en/jobqueue/)

  The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

- `class` [`ActiveJob`](/CodecLab/en/activejob/)

  The job running right now: an encode, a quality analysis, an audio encode, the analysis of an original video or the preparation of a series.

- `struct` [`QueuedJob`](/CodecLab/en/queuedjob/)

  A job waiting in the queue: it starts when those before it have finished.

- `struct` [`JobContext`](/CodecLab/en/jobcontext/)

  What the queue makes available to the running job: a way to report stage and progress, the control of the FFmpeg process (with which the queue can pause or terminate it) and the stopwatch, which excludes pauses.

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
