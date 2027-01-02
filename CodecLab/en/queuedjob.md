---
title: "QueuedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L81-L92"
---

A job waiting in the queue: it starts when those before it have finished.

```swift
struct QueuedJob: Identifiable
```

## Overview

It contains only what is needed to recognize it (the type and what it works on): the actual job is prepared when it is time to start, so it uses the most up-to-date data.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

The identifier of the queued job.

### <a id="kind" href="#kind">`kind`</a>

```swift
let kind: ActiveJob.Kind
```

The type of job.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

What it works on (see [`subjectID`](/CodecLab/en/activejob/#subjectid)).

### <a id="outputurl" href="#outputurl">`outputURL`</a>

```swift
var outputURL: URL? = nil
```

The file to produce; only for encodes.

### <a id="series" href="#series">`series`</a>

```swift
var series: SeriesRequest? = nil
```

The series to prepare; only for [`seriesPreparation`](/CodecLab/en/activejob/#kind/seriespreparation).

## See Also

### The job queue

- `class` [`JobQueue`](/CodecLab/en/jobqueue/)

  The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

- `class` [`ActiveJob`](/CodecLab/en/activejob/)

  The job running right now: an encode, a quality analysis, an audio encode, the analysis of an original video or the preparation of a series.

- `struct` [`PreparedJob`](/CodecLab/en/preparedjob/)

  A job ready to start: how to show it to the user and what to run.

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
