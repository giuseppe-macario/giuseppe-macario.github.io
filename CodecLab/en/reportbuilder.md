---
title: "ReportBuilder"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L115-L682"
---

The writing of the report from the saved data: all the text is composed by CodecLab with the measured values.

```swift
enum ReportBuilder
```

## Overview

The report states facts and applies a single, declared criterion: it describes the original file and the encodes made, gives the ranking by mean VMAF, the times and a table, and indicates the best encode among those tried (see [`QualityInsights`](/CodecLab/en/qualityinsights/)). It updates itself when experiments or analyses change.

## Type methods

### <a id="report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)" href="#report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)">`report(sourceName:item:document:fileFingerprint:experiments:analyses:audioExperiments:)`</a>

```swift
static func report(
    sourceName: String,
    item: MediaLibraryItem?,
    document: FFprobeDocument?,
    fileFingerprint: FileFingerprint? = nil,
    experiments: [EncodingExperiment],
    analyses: [VideoQualityAnalysisResult],
    audioExperiments: [AudioExperiment]
) -> AnalysisReport
```

Prepares the report on an original file.

Sections with no data (for example audio, if there are no audio experiments) are left out.

#### Parameters

- `sourceName`

  The name of the original file.

- `item`

  The Library item, if it still exists.

- `document`

  The information read now by FFprobe; `nil` if the file cannot be reached.

- `fileFingerprint`

  The current fingerprint of the file: the saved analyses of the original video are used only if they match; `nil` if the file cannot be reached (the saved ones are used).

- `experiments`

  The file's video experiments.

- `analyses`

  The analyses of those experiments.

- `audioExperiments`

  The file's audio experiments.

#### Returns

The report, with the best encode among those tried, if there is one.

## See Also

### Curves, BD-rate and report

- `struct` [`QualityCurvePoint`](/CodecLab/en/qualitycurvepoint/)

  A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

- `struct` [`QualityCurveGroup`](/CodecLab/en/qualitycurvegroup/)

  The analyses of the same original video and the same clip, with the points of their curves.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/en/qualitycurvegroupbuilder/)

  The building of the groups of curves from the saved analyses: it groups the analyses by video and clip and, for each experiment, uses the most recent analysis.

- `enum` [`QualityCurveMetric`](/CodecLab/en/qualitycurvemetric/)

  The metric on the vertical axis of the quality/bitrate curve: mean VMAF, mean luma PSNR or mean SSIM.

- `enum` [`BDRate`](/CodecLab/en/bdrate/)

  The BD-rate (Bjøntegaard Delta rate): how much more or less bitrate one configuration needs than another to obtain the same quality.

- `enum` [`QualityInsights`](/CodecLab/en/qualityinsights/)

  The report's two judgments on quality, deliberately simple: the ranking of the configurations by mean VMAF and the best encode among those tried.

- `struct` [`AnalysisReport`](/CodecLab/en/analysisreport/)

  The report on an original file: the summary, in Italian, of all the work done on that file.

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
