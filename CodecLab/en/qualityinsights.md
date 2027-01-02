---
title: "QualityInsights"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityInsights.swift#L16-L129"
---

The report's two judgments on quality, deliberately simple: the ranking of the configurations by mean VMAF and the best encode among those tried.

```swift
enum QualityInsights
```

## Overview

The best encode is chosen with a single criterion, stated in the report: the lowest target bitrate at which at least one configuration reaches a mean VMAF of 90 and, at that bitrate, the configuration with the highest VMAF. Encodes with too high a bitrate, more than 25% above the target value, are excluded from both judgments, because they do not represent that bitrate.

## Type properties

### <a id="goodvmaf" href="#goodvmaf">`goodVMAF`</a>

```swift
static let goodVMAF = 90.0
```

The mean VMAF that the report considers satisfactory: it is the threshold of the best-encode criterion. It is a widespread practical threshold, not a standard.

### <a id="bestencodingcriterion" href="#bestencodingcriterion">`bestEncodingCriterion`</a>

```swift
static let bestEncodingCriterion = …
```

The best-encode criterion, written in the report.

## Type methods

### <a id="usablepoints(_:)" href="#usablepoints(_:)">`usablePoints(_:)`</a>

```swift
static func usablePoints(_ points: [QualityCurvePoint]) -> [QualityCurvePoint]
```

The useful points of a curve: without the encodes with too high a bitrate, in bitrate order.

Encodes with too high a bitrate ([`isOffTarget`](/CodecLab/en/qualitycurvepoint/#isofftarget)) do not represent the target bitrate: they enter neither the ranking nor the choice.

### <a id="ranking(of:)" href="#ranking(of:)">`ranking(of:)`</a>

```swift
static func ranking(of points: [QualityCurvePoint]) -> [RankedSeries]
```

The configurations from best to worst by mean VMAF, computed over the target bitrates that all of them tried: this makes the comparison fair.

Only target-bitrate curves are included. CRF and QP curves have no target bitrate and cannot be put on a par with the others; and if the bitrate-based curves do not even have one target bitrate in common, no ranking is made: averages taken over different bitrates would simply reward the curve encoded at higher bitrates.

#### Parameters

- `points`

  The points of the chart.

#### Returns

The ranking; empty if there are no useful points or bitrates in common.

### <a id="hasnocommontargets(_:)" href="#hasnocommontargets(_:)">`hasNoCommonTargets(_:)`</a>

```swift
static func hasNoCommonTargets(_ points: [QualityCurvePoint]) -> Bool
```

True if the chart has several target-bitrate curves but no target bitrate in common: the report says so, instead of leaving out the ranking without a word.

### <a id="bestencoding(of:)" href="#bestencoding(of:)">`bestEncoding(of:)`</a>

```swift
static func bestEncoding(of points: [QualityCurvePoint]) -> (point: QualityCurvePoint, reachesGoodQuality: Bool)?
```

The best encode among those tried (see [`bestEncodingCriterion`](/CodecLab/en/qualityinsights/#bestencodingcriterion)).

First comes the lowest target bitrate at which some encode reaches the mean VMAF of [`goodVMAF`](/CodecLab/en/qualityinsights/#goodvmaf), and there the encode with the highest VMAF is taken. Encodes with no target bitrate (CRF, QP) are sorted by measured bitrate. If none reaches the threshold, the encode with the highest VMAF overall is chosen.

#### Parameters

- `points`

  The points of the chart.

#### Returns

The encode and whether it reaches the threshold; `nil` if there are no useful points.

### <a id="shortseriesnames(_:)" href="#shortseriesnames(_:)">`shortSeriesNames(_:)`</a>

```swift
static func shortSeriesNames(_ settings: [EncodingSettings]) -> [CurveKey: String]
```

A short name for each curve, for the headers of the report's table: for example "H.264 hw" and "HEVC sw".

#### Parameters

- `settings`

  The settings of one encode per curve.

#### Returns

The short name of each curve; empty if two curves would have the same short name (for example, same codec and encoder with different GOPs).

## Structure <a id="rankedseries" href="#rankedseries">`RankedSeries`</a>

```swift
struct RankedSeries
```

A configuration in the ranking.

## Properties of RankedSeries

### <a id="rankedseries/series" href="#rankedseries/series">`series`</a>

```swift
let series: CurveKey
```

The curve.

### <a id="rankedseries/settings" href="#rankedseries/settings">`settings`</a>

```swift
let settings: EncodingSettings
```

The settings of one of its encodes (codec, profile, encoder…).

### <a id="rankedseries/meanvmaf" href="#rankedseries/meanvmaf">`meanVMAF`</a>

```swift
let meanVMAF: Double
```

The mean VMAF over the bitrates considered.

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

- `enum` [`ReportBuilder`](/CodecLab/en/reportbuilder/)

  The writing of the report from the saved data: all the text is composed by CodecLab with the measured values.

- `struct` [`AnalysisReport`](/CodecLab/en/analysisreport/)

  The report on an original file: the summary, in Italian, of all the work done on that file.

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.
