---
title: "QualityCurveMetric"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L12-L64"
---

The metric on the vertical axis of the quality/bitrate curve: mean VMAF, mean luma PSNR or mean SSIM.

```swift
enum QualityCurveMetric: String, CaseIterable, Identifiable
```

## Cases

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
case vmaf
```

Mean VMAF.

### <a id="psnry" href="#psnry">`psnrY`</a>

```swift
case psnrY
```

Mean luma PSNR, in dB.

### <a id="ssim" href="#ssim">`ssim`</a>

```swift
case ssim
```

Mean SSIM.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

The identifier of the metric.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

The short name, for the menu.

### <a id="axistitle" href="#axistitle">`axisTitle`</a>

```swift
var axisTitle: String { get }
```

The title of the vertical axis.

## Methods

### <a id="value(from:)" href="#value(from:)">`value(from:)`</a>

```swift
func value(from result: VideoQualityAnalysisResult) -> Double?
```

The value of the metric in an analysis.

#### Parameters

- `result`

  The analysis.

#### Returns

The value, or `nil` if the analysis does not contain it.

### <a id="formatted(_:)" href="#formatted(_:)">`formatted(_:)`</a>

```swift
func formatted(_ value: Double) -> String
```

The value with the decimals and the unit suited to the metric, for example "93,25", "42,38 dB" or "0,9791".

## See Also

### Curves, BD-rate and report

- `struct` [`QualityCurvePoint`](/CodecLab/en/qualitycurvepoint/)

  A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

- `struct` [`QualityCurveGroup`](/CodecLab/en/qualitycurvegroup/)

  The analyses of the same original video and the same clip, with the points of their curves.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/en/qualitycurvegroupbuilder/)

  The building of the groups of curves from the saved analyses: it groups the analyses by video and clip and, for each experiment, uses the most recent analysis.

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
