---
title: "JobQueue"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L132-L348"
---

The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

```swift
@Observable
final class JobQueue
```

## Overview

Encodes and analyses keep the Mac very busy; running them in parallel would not make them faster and would distort the measured times. That is why all the work that decodes or encodes an entire video goes through here: encodes and quality analyses, the analysis of the original video and the trial encode with which “Crea serie” (Create series) chooses the bitrates.

The queue does not know what the jobs do: when one reaches the head it asks [`JobFactory`](/CodecLab/en/jobfactory/) to prepare it, runs it and moves on to the next. It takes care of what applies to all of them: pausing and resuming, cancelling one job or all, and a stopwatch that excludes pauses, so encoding times stay comparable.

## Properties

### <a id="current" href="#current">`current`</a>

```swift
private(set) var current: ActiveJob?
```

The current job, if any.

### <a id="pending" href="#pending">`pending`</a>

```swift
private(set) var pending: [QueuedJob] = []
```

The waiting jobs, in order.

### <a id="currentoutputurl" href="#currentoutputurl">`currentOutputURL`</a>

```swift
private(set) var currentOutputURL: URL?
```

The file that the current job must produce, if it is an encode.

### <a id="finishedcount" href="#finishedcount">`finishedCount`</a>

```swift
private(set) var finishedCount = 0
```

Jobs finished since the queue started working: used to show “job 3 of 16”. It goes back to zero when there is nothing left to do.

### <a id="prepare" href="#prepare">`prepare`</a>

```swift
@ObservationIgnored var prepare: (QueuedJob) -> PreparedJob? = { _ in nil }
```

Prepares a job that has reached the head of the queue. Returns nil if it cannot start (for example, an unreachable file): the error has already been reported and the queue moves on to the next one.

### <a id="onjobfinished" href="#onjobfinished">`onJobFinished`</a>

```swift
@ObservationIgnored var onJobFinished: () -> Void = {}
```

Called at the end of every job, whether it succeeded, failed or was cancelled.

### <a id="partialfilejournal" href="#partialfilejournal">`partialFileJournal`</a>

```swift
@ObservationIgnored var partialFileJournal: PartialFileJournal?
```

The journal of the partial file being written, for cleaning it up at the next launch if the app closes abnormally; `nil` in tests.

### <a id="isbusy" href="#isbusy">`isBusy`</a>

```swift
var isBusy: Bool { get }
```

True if a job is running or waiting: new jobs start after these.

### <a id="position" href="#position">`position`</a>

```swift
var position: (current: Int, total: Int)? { get }
```

The position of the current job in the queue, for example 3 of 16; `nil` if the queue is idle.

### <a id="overallprogress" href="#overallprogress">`overallProgress`</a>

```swift
var overallProgress: Double? { get }
```

The overall progress of the queue (0–1): the finished jobs plus the completed part of the current one. Every job counts the same, even though an encode and an analysis take different times.

## Methods

### <a id="enqueue(_:)" href="#enqueue(_:)">`enqueue(_:)`</a>

```swift
func enqueue(_ jobs: [QueuedJob])
```

Adds jobs to the end of the queue and starts the first one, if the queue was idle.

#### Parameters

- `jobs`

  The jobs, in the order in which to run them.

### <a id="enqueue(_:)-2" href="#enqueue(_:)-2">`enqueue(_:)`</a>

```swift
func enqueue(_ job: QueuedJob)
```

Adds a job to the end of the queue and starts it, if the queue was idle.

#### Parameters

- `job`

  The job.

### <a id="remove(id:)" href="#remove(id:)">`remove(id:)`</a>

```swift
func remove(id: UUID)
```

Removes a waiting job.

#### Parameters

- `id`

  The identifier of the queued job.

### <a id="removeall(for:)" href="#removeall(for:)">`removeAll(for:)`</a>

```swift
func removeAll(for subjectIDs: Set<UUID>)
```

Removes all the waiting jobs that concern the given items. The current job is not touched.

#### Parameters

- `subjectIDs`

  Experiments, Library files or series.

### <a id="isrunning(_:)" href="#isrunning(_:)">`isRunning(_:)`</a>

```swift
func isRunning(_ subjectID: UUID) -> Bool
```

True if the current job concerns the item.

#### Parameters

- `subjectID`

  An experiment, a Library file or a series.

### <a id="haspending(_:for:)" href="#haspending(_:for:)">`hasPending(_:for:)`</a>

```swift
func hasPending(
    _ kind: ActiveJob.Kind,
    for subjectID: UUID
) -> Bool
```

True if a job of this type is running or queued for the item.

#### Parameters

- `kind`

  The type of job.

- `subjectID`

  An experiment, a Library file or a series.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Pauses the current job, if it allows it.

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Resumes the paused job.

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Cancels the current job; then the next one starts.

### <a id="cancelall()" href="#cancelall()">`cancelAll()`</a>

```swift
func cancelAll()
```

Empties the queue and then cancels the current job: when it ends, nothing else starts.

### <a id="stopbeforetermination()" href="#stopbeforetermination()">`stopBeforeTermination()`</a>

```swift
func stopBeforeTermination()
```

When the app closes, FFmpeg must not be left running (or suspended) on its own, and the job has no time to clean up: the partial file must be deleted here.

## See Also

### The job queue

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

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
