---
title: "OutputNaming"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L538-L574"
---

The names of the files produced by the series.

```swift
enum OutputNaming
```

## Type methods

### <a id="availablefileurl(in:name:extension:reserved:)" href="#availablefileurl(in:name:extension:reserved:)">`availableFileURL(in:name:extension:reserved:)`</a>

```swift
static func availableFileURL(
    in folder: URL,
    name: String,
    extension fileExtension: String,
    reserved: Set<String>
) -> URL
```

The first free name for a series file: `nome.estensione`, then `nome_2.estensione`, `nome_3.estensione`…

A name is taken if the file exists, if an encode is writing it (its partial file is there) or if a queued job will produce it. This way, redoing a series in the same folder does not overwrite the files of the previous series. Partial files left over from an interrupted run are deleted at launch (see [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)).

#### Parameters

- `folder`

  The folder.

- `name`

  The name without extension, for example `akiyo_hevc_275k_hw`.

- `fileExtension`

  The extension, for example `mp4`.

- `reserved`

  The paths already assigned to other jobs.

#### Returns

The file to produce.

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

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.
