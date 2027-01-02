---
title: "BDRate"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/BDRate.swift#L19-L360"
---

The BD-rate (Bjøntegaard Delta rate): how much more or less bitrate one configuration needs than another to obtain the same quality.

```swift
enum BDRate
```

## Overview

It is the standard number for comparing two encoders: −30% means that, at equal quality, the configuration under test uses 30% less bitrate than the reference. CodecLab shows it below the quality/bitrate curve, comparing software with hardware and HEVC with H.264.

The calculation approximates the logarithm of the bitrate with a third-degree polynomial of the quality and averages it over the quality range shared by the two curves. When quality approaches the maximum (VMAF almost 100 at several bitrates) the polynomial oscillates and would give absurd values: in that case, recognizable because the polynomial does not always increase with quality, a piecewise interpolation that cannot oscillate (PCHIP) is used, as in the updated version of the method.

## Type properties

### <a id="minimumpointcount" href="#minimumpointcount">`minimumPointCount`</a>

```swift
static let minimumPointCount = 3
```

The minimum number of points per curve: with 3, a second-degree polynomial is used.

## Type methods

### <a id="comparisons(of:)" href="#comparisons(of:)">`comparisons(of:)`</a>

```swift
static func comparisons(of points: [QualityCurvePoint]) -> [Comparison]
```

The meaningful comparisons between the curves of a chart.

- Each software curve is compared with the hardware curve of the same codec and profile (with the same GOP, if there is one): how much bitrate software saves, that is, how much is lost with hardware.
- Each HEVC curve is compared with the H.264 curve of the same type of encoder (with the same GOP, if there is one).

If no pair matches these rules, all the curves are compared with the first H.264 one in curve order ([`CurveKey`](/CodecLab/en/curvekey/)), or with the very first one.

Encodes with too high a bitrate ([`isOffTarget`](/CodecLab/en/qualitycurvepoint/#isofftarget)) are left out of the calculation.

#### Parameters

- `points`

  The points of the chart, from one or more curves.

#### Returns

The comparisons, in the order of the rules; empty if there is only one curve.

### <a id="percent(reference:test:)" href="#percent(reference:test:)">`percent(reference:test:)`</a>

```swift
static func percent(
    reference: [Point],
    test: [Point]
) -> Double?
```

The BD-rate of one curve relative to another.

With 4 or more points per curve it is the classic method, with a third-degree polynomial; with 3 points the polynomial is second-degree, because there are not enough of them for the third.

#### Parameters

- `reference`

  The reference curve.

- `test`

  The curve under test.

#### Returns

The percentage difference in bitrate (−30 means 30% less bitrate), or `nil` if a curve has fewer than 3 points or the curves have no quality range in common.

## Structure <a id="point" href="#point">`Point`</a>

```swift
struct Point
```

A point of a curve.

## Properties of Point

### <a id="point/bitratekbps" href="#point/bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

### <a id="point/quality" href="#point/quality">`quality`</a>

```swift
let quality: Double
```

## Structure <a id="comparison" href="#comparison">`Comparison`</a>

```swift
struct Comparison
```

A comparison between two curves.

## Properties of Comparison

### <a id="comparison/series" href="#comparison/series">`series`</a>

```swift
let series: CurveKey
```

The curve under test.

### <a id="comparison/reference" href="#comparison/reference">`reference`</a>

```swift
let reference: CurveKey
```

The reference curve.

### <a id="comparison/seriesname" href="#comparison/seriesname">`seriesName`</a>

```swift
let seriesName: String
```

The name of the curve under test, as in the charts.

### <a id="comparison/referencename" href="#comparison/referencename">`referenceName`</a>

```swift
let referenceName: String
```

The name of the reference curve.

### <a id="comparison/percent" href="#comparison/percent">`percent`</a>

```swift
let percent: Double?
```

The BD-rate; `nil` if it cannot be computed.

### <a id="comparison/reason" href="#comparison/reason">`reason`</a>

```swift
let reason: String?
```

Why the BD-rate cannot be computed, for example “fewer than 3 encodes, excluding those with too high a bitrate”; `nil` if it can.

## Structure <a id="monotonecurve" href="#monotonecurve">`MonotoneCurve`</a>

```swift
struct MonotoneCurve
```

A ln(bitrate) curve as a function of quality, interpolated piecewise with monotone Hermite cubics (the Fritsch–Carlson method, known as PCHIP): it passes through all the points and, between two points, neither rises above nor falls below their values, so it does not oscillate.

## Initializers of MonotoneCurve

### <a id="monotonecurve/init(points:)" href="#monotonecurve/init(points:)">`init(points:)`</a>

```swift
init?(points: [Point])
```

#### Parameters

- `points`

  The points of the curve (at least 2, all with different quality values).

#### Returns

`nil` if there are fewer than 2 points or two points have the same quality.

## Methods of MonotoneCurve

### <a id="monotonecurve/value(at:)" href="#monotonecurve/value(at:)">`value(at:)`</a>

```swift
func value(at quality: Double) -> Double
```

ln(bitrate) at the given quality (within the range of the points).

### <a id="monotonecurve/integral(from:to:)" href="#monotonecurve/integral(from:to:)">`integral(from:to:)`</a>

```swift
func integral(
    from low: Double,
    to high: Double
) -> Double
```

The integral between two qualities, with Simpson's rule over 2000 intervals: more than enough for such a smooth curve.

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
