---
title: "ReportSection"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L47-L57"
---

A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

```swift
struct ReportSection: Identifiable
```

## Properties

### <a id="title" href="#title">`title`</a>

```swift
let title: String
```

The title, which also serves as the identifier.

### <a id="paragraphs" href="#paragraphs">`paragraphs`</a>

```swift
var paragraphs: [String] = []
```

The paragraphs, composed by CodecLab: ready-made sentences with the computed values, and therefore always exact.

### <a id="tables" href="#tables">`tables`</a>

```swift
var tables: [ReportTable] = []
```

The tables, after the paragraphs: few, only where they help reading.

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

The title of the section.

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

- `struct` [`AnalysisReport`](/CodecLab/en/analysisreport/)

  The report on an original file: the summary, in Italian, of all the work done on that file.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
