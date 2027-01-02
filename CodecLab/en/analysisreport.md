---
title: "AnalysisReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L63-L104"
---

The report on an original file: the summary, in Italian, of all the work done on that file.

```swift
struct AnalysisReport
```

## Overview

It is read in the Reports section and can be copied or saved as Markdown. It contains the sections and, at the end, the best encode among those tried with the criterion used to choose it.

## Properties

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

The name of the original file.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

The creation date.

### <a id="sections" href="#sections">`sections`</a>

```swift
var sections: [ReportSection]
```

The sections, in reading order.

### <a id="recommendation" href="#recommendation">`recommendation`</a>

```swift
var recommendation: String? = nil
```

The final recommendation, computed by CodecLab and highlighted at the end of the report.

### <a id="recommendationcriterion" href="#recommendationcriterion">`recommendationCriterion`</a>

```swift
var recommendationCriterion: String? = nil
```

The criterion with which the best encode was chosen, in a separate, less prominent paragraph; `nil` if no encode reaches the threshold (the choice is then the highest one, and the recommendation already says so).

### <a id="markdown" href="#markdown">`markdown`</a>

```swift
var markdown: String { get }
```

The report in Markdown, for copying or saving it.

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

- `enum` [`ReportBuilder`](/CodecLab/en/reportbuilder/)

  The writing of the report from the saved data: all the text is composed by CodecLab with the measured values.

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
