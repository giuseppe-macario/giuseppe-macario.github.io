---
title: "QualityCurveGroupBuilder"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L174-L262"
---

The building of the groups of curves from the saved analyses: it groups the analyses by video and clip and, for each experiment, uses the most recent analysis.

```swift
enum QualityCurveGroupBuilder
```

## Type methods

### <a id="build(results:experiments:metric:)" href="#build(results:experiments:metric:)">`build(results:experiments:metric:)`</a>

```swift
static func build(
    results: [VideoQualityAnalysisResult],
    experiments: [EncodingExperiment],
    metric: QualityCurveMetric
) -> [QualityCurveGroup]
```

Groups the analyses by original file and clip and derives the points of the curves from them.

For each experiment, the most recent analysis counts. Analyses with no actual bitrate or no value for the metric give no points.

#### Parameters

- `results`

  The analyses.

- `experiments`

  The experiments, for tracing back to the original file.

- `metric`

  The metric of the vertical axis.

#### Returns

The groups, in name order.

## See Also

### Curves, BD-rate and report

- `struct` [`QualityCurvePoint`](/CodecLab/en/qualitycurvepoint/)

  A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

- `struct` [`QualityCurveGroup`](/CodecLab/en/qualitycurvegroup/)

  The analyses of the same original video and the same clip, with the points of their curves.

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
