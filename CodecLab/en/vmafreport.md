---
title: "VMAFReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L36-L86"
---

The report produced by libvmaf during the analysis: the averages of the metrics and the VMAF of every frame.

```swift
struct VMAFReport: Decodable
```

## Overview

The frame-by-frame VMAF is used to find the worst moments, which the average hides, and to draw the chart of VMAF along the video.

## Initializers

### <a id="init(comparedframecount:vmafperframe:pooledmetrics:)" href="#init(comparedframecount:vmafperframe:pooledmetrics:)">`init(comparedFrameCount:vmafPerFrame:pooledMetrics:)`</a>

```swift
init(
    comparedFrameCount: Int,
    vmafPerFrame: [Double],
    pooledMetrics: QualityMetricSummary
)
```

Creates a report from its values.

It is used to combine two reports: when the video is upscaled to 1080p, VMAF comes from one calculation and PSNR and SSIM from another.

#### Parameters

- `comparedFrameCount`

  The number of frames compared.

- `vmafPerFrame`

  The VMAF of every frame.

- `pooledMetrics`

  The averages of the metrics.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

Reads the report, sorts the frames and rounds VMAF to two decimals, which are enough and greatly reduce the space taken in the saved files.

## Properties

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

The number of frames compared.

### <a id="vmafperframe" href="#vmafperframe">`vmafPerFrame`</a>

```swift
let vmafPerFrame: [Double]
```

The VMAF of every frame, in order, rounded to two decimals.

### <a id="pooledmetrics" href="#pooledmetrics">`pooledMetrics`</a>

```swift
let pooledMetrics: QualityMetricSummary
```

The averages of the metrics.

## Enumeration <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Cases of CodingKeys

### <a id="codingkeys/frames" href="#codingkeys/frames">`frames`</a>

```swift
case frames
```

### <a id="codingkeys/pooledmetrics" href="#codingkeys/pooledmetrics">`pooledMetrics`</a>

```swift
case pooledMetrics = "pooled_metrics"
```

## See Also

### Quality analysis

- `struct` [`QualityAnalysisService`](/CodecLab/en/qualityanalysisservice/)

  The quality analysis: the comparison of the encoded video with the original, frame by frame.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/en/videoqualityanalysisresult/)

  The result of a quality analysis: how faithful the encoded video is to the original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/en/qualityanalysisoutput/)

  The result of an analysis that has just finished: the summary to save in the list of analyses and the per-frame values, to save separately.

- `struct` [`AnalysisFrameData`](/CodecLab/en/analysisframedata/)

  The per-frame values of an analysis, saved in a separate file (see [`FrameDataStore`](/CodecLab/en/framedatastore/)).

- `struct` [`VMAFPlan`](/CodecLab/en/vmafplan/)

  The VMAF model used and the change of resolution, if any, before the calculation.

- `struct` [`VMAFFrameStatistics`](/CodecLab/en/vmafframestatistics/)

  The per-frame VMAF statistics saved in the result: how many values, minimum and worst frame.

- `struct` [`QualityMetricSummary`](/CodecLab/en/qualitymetricsummary/)

  The averages of the three quality metrics over the whole video: VMAF, luma PSNR and SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/en/framequantizationsample/)

  The QP (quantization parameter) of a frame, as reported by the software encoder.

- `enum` [`FrameQuantizationParser`](/CodecLab/en/framequantizationparser/)

  The reading of every frame's QP from the data written by the software encoders: x264's debug log and x265's CSV file.

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
