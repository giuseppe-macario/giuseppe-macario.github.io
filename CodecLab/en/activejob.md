---
title: "ActiveJob"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L16-L65"
---

The job running right now: an encode, a quality analysis, an audio encode, the analysis of an original video or the preparation of a series.

```swift
@Observable
final class ActiveJob
```

## Overview

It contains what is needed to show it: the type of job, the stage (“First pass”, “VMAF analysis”…), the progress and the pause state. It is observable on its own: when the progress changes (FFmpeg reports it about twice a second) only the progress bars are updated, not the rest of the window.

## Initializers

### <a id="init(kind:subjectid:stage:isprogressdeterminate:canpause:)" href="#init(kind:subjectid:stage:isprogressdeterminate:canpause:)">`init(kind:subjectID:stage:isProgressDeterminate:canPause:)`</a>

```swift
init(
    kind: Kind,
    subjectID: UUID,
    stage: String,
    isProgressDeterminate: Bool,
    canPause: Bool
)
```

Creates the description of a job.

#### Parameters

- `kind`

  The type of job.

- `subjectID`

  The experiment, the Library file or the series (see [`subjectID`](/CodecLab/en/activejob/#subjectid)).

- `stage`

  The initial stage, shown to the user.

- `isProgressDeterminate`

  True if the progress can be measured.

- `canPause`

  True if the job can be paused.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

The job's identifier.

### <a id="kind-2" href="#kind-2">`kind`</a>

```swift
let kind: Kind
```

The type of job.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

What it works on: the experiment (video or audio) for encodes and analyses, the Library file for the analysis of the original, the series to create for its preparation.

### <a id="stage" href="#stage">`stage`</a>

```swift
var stage: String
```

The current stage, shown to the user.

### <a id="progress" href="#progress">`progress`</a>

```swift
var progress: Double = 0
```

The progress (0–1).

### <a id="isprogressdeterminate" href="#isprogressdeterminate">`isProgressDeterminate`</a>

```swift
var isProgressDeterminate: Bool
```

False if the progress cannot be measured: an indeterminate bar is shown.

### <a id="canpause" href="#canpause">`canPause`</a>

```swift
var canPause: Bool
```

True if the job can be paused right now.

### <a id="ispaused" href="#ispaused">`isPaused`</a>

```swift
var isPaused = false
```

True if the job is paused.

## Enumeration <a id="kind" href="#kind">`Kind`</a>

```swift
enum Kind
```

The types of job.

## Cases of Kind

### <a id="kind/encoding" href="#kind/encoding">`encoding`</a>

```swift
case encoding
```

The encoding of a video experiment.

### <a id="kind/qualityanalysis" href="#kind/qualityanalysis">`qualityAnalysis`</a>

```swift
case qualityAnalysis
```

The quality analysis of a video experiment.

### <a id="kind/audioencoding" href="#kind/audioencoding">`audioEncoding`</a>

```swift
case audioEncoding
```

The encoding of an audio experiment.

### <a id="kind/sourceanalysis" href="#kind/sourceanalysis">`sourceAnalysis`</a>

```swift
case sourceAnalysis
```

The analysis of an original video in the Library: I/P/B frames and trial encode.

### <a id="kind/seriespreparation" href="#kind/seriespreparation">`seriesPreparation`</a>

```swift
case seriesPreparation
```

The preparation of a series: trial encode, choice of the bitrates and queueing of the series.

## See Also

### The job queue

- `class` [`JobQueue`](/CodecLab/en/jobqueue/)

  The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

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

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
