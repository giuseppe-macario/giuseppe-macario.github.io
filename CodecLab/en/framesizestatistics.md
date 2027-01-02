---
title: "FrameSizeStatistics"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L360-L397"
---

The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

```swift
enum FrameSizeStatistics
```

## Overview

They are used by the chart “Dimensione dei fotogrammi / Bitrate al secondo” (Frame size / Bitrate per second), which shows where the encoder spent the most bits.

## Type methods

### <a id="bitratepersecondkbps(framesizes:framespersecond:)" href="#bitratepersecondkbps(framesizes:framespersecond:)">`bitratePerSecondKbps(frameSizes:framesPerSecond:)`</a>

```swift
static func bitratePerSecondKbps(
    frameSizes: [Int],
    framesPerSecond: Double
) -> [Double]
```

The bitrate of each second of video.

The frames are grouped by second according to the frame rate; the last group may be shorter than one second, and its bitrate takes the actual duration into account.

#### Parameters

- `frameSizes`

  The size of every frame, in bytes, in display order.

- `framesPerSecond`

  The frame rate.

#### Returns

The bitrate of each second, in kb/s; empty if the frame rate is not valid.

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

- `struct` [`VMAFReport`](/CodecLab/en/vmafreport/)

  The report produced by libvmaf during the analysis: the averages of the metrics and the VMAF of every frame.

- `struct` [`QualityMetricSummary`](/CodecLab/en/qualitymetricsummary/)

  The averages of the three quality metrics over the whole video: VMAF, luma PSNR and SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/en/framequantizationsample/)

  The QP (quantization parameter) of a frame, as reported by the software encoder.

- `enum` [`FrameQuantizationParser`](/CodecLab/en/framequantizationparser/)

  The reading of every frame's QP from the data written by the software encoders: x264's debug log and x265's CSV file.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
