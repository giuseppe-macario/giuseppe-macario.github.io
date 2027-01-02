---
title: "QualityCurveChartView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L269-L500"
---

The quality/bitrate curve of a video: one line per configuration, one point per encode.

```swift
struct QualityCurveChartView: View
```

## Overview

It is the main chart of Quality analysis: at equal bitrate, the higher curve is the better one. Moving the pointer over a point shows its details; with a click, or with the “Ingrandisci” (Enlarge) button, the chart opens in a larger window. Below the curve is the BD-rate table.

## Properties

### <a id="group" href="#group">`group`</a>

```swift
let group: QualityCurveGroup
```

The group to draw.

### <a id="metric" href="#metric">`metric`</a>

```swift
let metric: QualityCurveMetric
```

The metric of the vertical axis.

### <a id="chartheight" href="#chartheight">`chartHeight`</a>

```swift
var chartHeight: CGFloat = 300
```

The height of the chart: larger in the enlarged window.

### <a id="onenlarge" href="#onenlarge">`onEnlarge`</a>

```swift
var onEnlarge: (() -> Void)? = nil
```

Opens the chart in a separate window (button and click on the chart); `nil` in the window itself.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## See Also

### Charts and shared components

- `struct` [`FrameTimelineView`](/CodecLab/en/frametimelineview/)

  The values of every frame along the video, in charts stacked on the same axis: VMAF, QP (only for software encodes) and frame size or bitrate of each second.

- `struct` [`FrameQuantizationView`](/CodecLab/en/framequantizationview/)

  The QP of software encodes: the average by frame type (I, P, B) and the complete list of values, frame by frame.

- `struct` [`FrameComparisonView`](/CodecLab/en/framecomparisonview/)

  The visual comparison of a frame: original and encoded side by side, to see with your own eyes what VMAF measures.

- `struct` [`FrameComparison`](/CodecLab/en/framecomparison/)

  The same frame of the original and of the encoded video, extracted from the two files and ready for comparison, with its VMAF.

- `struct` [`FrameDetailsReader`](/CodecLab/en/framedetailsreader/)

  Reads the per-frame values of an analysis (VMAF, sizes, types, QP) and passes them to the content.

- `struct` [`LogBitrateAxis`](/CodecLab/en/logbitrateaxis/)

  The bitrate axis of the charts, on a logarithmic scale, with readable intermediate values.

- `struct` [`ChartTooltip`](/CodecLab/en/charttooltip/)

  The box with the information about the point indicated by the pointer in a chart.

- `struct` [`ChartPointerOverlay`](/CodecLab/en/chartpointeroverlay/)

  A transparent layer over a chart, which follows the pointer and the clicks.

- `struct` [`EnlargeChartButton`](/CodecLab/en/enlargechartbutton/)

  The button with two arrows that opens a chart in a separate, larger window.

- `struct` [`QualitySummaryView`](/CodecLab/en/qualitysummaryview/)

  The quality summary in an experiment's tab: the metrics of the latest analysis and the “Vedi analisi” (See analysis) link to the Quality analysis section.

- `struct` [`QualityMetricsRow`](/CodecLab/en/qualitymetricsrow/)

  The three mean metrics of an analysis, side by side.

- `struct` [`QualityMetricView`](/CodecLab/en/qualitymetricview/)

  The value of a quality metric (VMAF, PSNR or SSIM) with its title, as it appears in the tabs.

- `struct` [`MetadataRow`](/CodecLab/en/metadatarow/)

  A “label → value” row of the information tables, for example “Chip → Apple M4” in System.

- `struct` [`FlowLayout`](/CodecLab/en/flowlayout/)

  Lays out the views in rows, wrapping when there is no more space, like the words of a text.

- `struct` [`ChartWindowView`](/CodecLab/en/chartwindowview/)

  The window of an enlarged chart, opened with the “Ingrandisci” (Enlarge) button (or with a click on the curve) in Quality analysis.

- `enum` [`ChartWindowRequest`](/CodecLab/en/chartwindowrequest/)

  The chart to open in a separate window: the quality/bitrate curve of a video or the charts along the video of an analysis.

- `struct` [`QueueToolbarIndicator`](/CodecLab/en/queuetoolbarindicator/)

  The queue indicator in the toolbar, visible from every section while there is a job.

- `struct` [`QueueStatusView`](/CodecLab/en/queuestatusview/)

  The status of the job queue, below the buttons that fill it: “Crea serie” (Create series) and “Crea esperimento” (Create experiment) in Video experiments, “Crea serie audio” (Create audio series) in Audio experiments.

- `struct` [`ClipEditor`](/CodecLab/en/clipeditor/)

  The switch “Usa solo uno spezzone del file” (Use only a clip of the file), with start and duration in seconds.

- `enum` [`MediaValueFormatter`](/CodecLab/en/mediavalueformatter/)

  The writing of durations, sizes and bitrates in the Italian format: “1:05”, “4,9 MB”, “755 kb/s”, “1,2 Mb/s”.
