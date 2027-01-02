---
title: "PartialFileJournal"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L402-L446"
---

The partial file that an encode is writing, noted in the app's preferences.

```swift
struct PartialFileJournal
```

## Overview

If the app closes normally, the queue deletes the partial file on its own. If instead it terminates abnormally (a crash, a forced shutdown), the hidden file `.nome.mp4.partial` would stay in the user's folder: at the next launch [`removeLeftover()`](/CodecLab/en/partialfilejournal/#removeleftover%28%29) finds it here and deletes it.

## Initializers

### <a id="init(defaults:)" href="#init(defaults:)">`init(defaults:)`</a>

```swift
init(defaults: UserDefaults = .standard)
```

Creates the journal.

#### Parameters

- `defaults`

  The preferences in which to note it; in tests, a separate store.

## Methods

### <a id="record(_:)" href="#record(_:)">`record(_:)`</a>

```swift
func record(_ url: URL?)
```

Notes the partial file of the job that is starting (or nothing, if the job has none).

### <a id="clear()" href="#clear()">`clear()`</a>

```swift
func clear()
```

Clears the note: the job is over and the partial file has been dealt with.

### <a id="removeleftover()" href="#removeleftover()">`removeLeftover()`</a>

```swift
@discardableResult
func removeLeftover() -> URL?
```

Deletes the partial file left over from an interrupted run, if any, and clears the note.

#### Returns

The deleted file, if there was one.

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

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.
