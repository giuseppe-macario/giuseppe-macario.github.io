---
title: "AnalysisFrameData"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L344-L351"
---

The per-frame values of an analysis, saved in a separate file (see [`FrameDataStore`](/CodecLab/en/framedatastore/)).

```swift
nonisolated struct AnalysisFrameData: Codable, Equatable, Sendable
```

## Overview

They are needed only by the charts along the video and by the frame comparison: they are read when the analysis's tab shows them, not when the app launches.

## Properties

### <a id="vmafperframe" href="#vmafperframe">`vmafPerFrame`</a>

```swift
var vmafPerFrame: [Double]
```

The VMAF of every frame.

### <a id="framesizes" href="#framesizes">`frameSizes`</a>

```swift
var frameSizes: [Int]?
```

The size of every frame of the encoded video, in bytes, in display order.

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
var frameTypes: String?
```

The type of every frame ("IBBPBBP…"), in the same order as [`frameSizes`](/CodecLab/en/analysisframedata/#framesizes).

## See Also

### Quality analysis

- `struct` [`QualityAnalysisService`](/CodecLab/en/qualityanalysisservice/)

  The quality analysis: the comparison of the encoded video with the original, frame by frame.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/en/videoqualityanalysisresult/)

  The result of a quality analysis: how faithful the encoded video is to the original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/en/qualityanalysisoutput/)

  The result of an analysis that has just finished: the summary to save in the list of analyses and the per-frame values, to save separately.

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

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
