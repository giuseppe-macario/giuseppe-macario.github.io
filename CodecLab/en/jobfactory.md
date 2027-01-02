---
title: "JobFactory"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L13-L533"
---

The preparation of the queue's jobs: it is the queue's [`prepare`](/CodecLab/en/jobqueue/#prepare) function.

```swift
@MainActor
final class JobFactory
```

## Overview

Each job is prepared when it reaches the head of the queue, not when it is queued: in the meantime, with a long queue, a file might have disappeared or an experiment might have been deleted. All the FFmpeg work that keeps the Mac busy goes through here, one job at a time, so that measured times stay comparable and every job can be paused or cancelled.

## Initializers

### <a id="init(library:records:tools:services:queue:report:)" href="#init(library:records:tools:services:queue:report:)">`init(library:records:tools:services:queue:report:)`</a>

```swift
init(
    library: LibraryStore,
    records: ExperimentRecords,
    tools: ToolStatus,
    services: any MediaServices,
    queue: JobQueue,
    report: @escaping (Error, String?) -> Void
)
```

Creates the job preparation, with the app components it needs.

#### Parameters

- `library`

  The Library.

- `records`

  Experiments, analyses and audio experiments.

- `tools`

  The status of the tools.

- `services`

  The operations that run FFmpeg and FFprobe.

- `queue`

  The queue, for removing jobs and queueing those of the series.

- `report`

  How to show an error to the user.

## Methods

### <a id="prepare(_:)" href="#prepare(_:)">`prepare(_:)`</a>

```swift
func prepare(_ next: QueuedJob) -> PreparedJob?
```

Prepares the job that has reached the head of the queue.

#### Parameters

- `next`

  The job.

#### Returns

The ready job, or `nil` if it cannot start (the error, if any, is shown).

### <a id="reservedoutputpaths()" href="#reservedoutputpaths()">`reservedOutputPaths()`</a>

```swift
func reservedOutputPaths() -> Set<String>
```

The files that queued jobs have yet to produce: they must not be assigned to other encodes.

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

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
