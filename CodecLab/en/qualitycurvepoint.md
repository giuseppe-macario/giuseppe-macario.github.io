---
title: "QualityCurvePoint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L71-L111"
---

A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

```swift
struct QualityCurvePoint: Identifiable
```

## Overview

The point also remembers the target bitrate: if the encoder exceeded it by more than 25%, the encode has too high a bitrate, is drawn as an empty circle and enters neither the BD-rate nor the report.

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

The identifier of the analysis from which the point comes.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

The actual video bitrate, in kb/s.

### <a id="value" href="#value">`value`</a>

```swift
let value: Double
```

The value of the metric.

### <a id="settings" href="#settings">`settings`</a>

```swift
let settings: EncodingSettings
```

The settings of the encode: the point's curve and the curves to compare in the BD-rate are derived from here.

### <a id="series" href="#series">`series`</a>

```swift
var series: CurveKey { get }
```

The curve to which the point belongs.

### <a id="seriesname" href="#seriesname">`seriesName`</a>

```swift
var seriesName: String { get }
```

The name of the curve, shown in the charts ([`curveSeriesName`](/CodecLab/en/encodingsettings/#curveseriesname)).

### <a id="target" href="#target">`target`</a>

```swift
var target: String { get }
```

The target of the encode, for example “Bitrate obiettivo: 950 kb/s” (Target bitrate) or “Controllo rate: CRF 23” (Rate control).

### <a id="targetkbps" href="#targetkbps">`targetKbps`</a>

```swift
var targetKbps: Double? { get }
```

The target bitrate, in kb/s; `nil` for CRF and QP, which have none.

### <a id="isofftarget" href="#isofftarget">`isOffTarget`</a>

```swift
var isOffTarget: Bool { get }
```

True if the measured bitrate exceeds the target by more than 25%.

It happens mostly with VideoToolbox, which does not go below a certain threshold (different for each video): points with different targets end up at almost the same bitrate. The point stays in the chart, because it is a true measurement, but does not enter the BD-rate.

### <a id="targetdeviationpercent" href="#targetdeviationpercent">`targetDeviationPercent`</a>

```swift
var targetDeviationPercent: Double? { get }
```

The deviation from the target as a percentage, for example +505; `nil` with no target.

## Type properties

### <a id="offtargettolerance" href="#offtargettolerance">`offTargetTolerance`</a>

```swift
static let offTargetTolerance = 1.25
```

By how much the measured bitrate can exceed the target before it is “too high”: 25%.

## See Also

### Curves, BD-rate and report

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

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
