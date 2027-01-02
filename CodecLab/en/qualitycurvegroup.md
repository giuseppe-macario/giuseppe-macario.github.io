---
title: "QualityCurveGroup"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L161-L170"
---

The analyses of the same original video and the same clip, with the points of their curves.

```swift
struct QualityCurveGroup: Identifiable
```

## Overview

Only these can be compared with each other: each group has its own chart in Quality analysis.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id: String
```

The identifier of the group: original file and clip.

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

The name of the group: the original file, with the clip if there is one.

### <a id="points" href="#points">`points`</a>

```swift
let points: [QualityCurvePoint]
```

The points of the curves: one per experiment, from the most recent analysis.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
let analyses: [VideoQualityAnalysisResult]
```

The analyses of the group, in comparison order (see [`comparisonOrder(_:_:)`](/CodecLab/en/encodingsettings/#comparisonorder%28_:_:%29)).

## See Also

### Curves, BD-rate and report

- `struct` [`QualityCurvePoint`](/CodecLab/en/qualitycurvepoint/)

  A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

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

- `struct` [`AnalysisReport`](/CodecLab/en/analysisreport/)

  The report on an original file: the summary, in Italian, of all the work done on that file.

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
