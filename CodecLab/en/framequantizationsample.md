---
title: "FrameQuantizationSample"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L56-L71"
---

The QP (quantization parameter) of a frame, as reported by the software encoder.

```swift
nonisolated struct FrameQuantizationSample: Codable, Equatable, Identifiable, Sendable
```

## Overview

The QP tells how much the encoder has “rounded” the details of that frame: the higher it is, the fewer the bits and the greater the quality loss. It is shown by the chart of QP along the video, aligned with VMAF, to understand whether a drop in quality is due to stronger quantization. VideoToolbox does not provide this data.

## Properties

### <a id="encodeorder" href="#encodeorder">`encodeOrder`</a>

```swift
let encodeOrder: Int
```

The position of the frame in encoding order (0, 1, 2, …).

### <a id="pictureordercount" href="#pictureordercount">`pictureOrderCount`</a>

```swift
let pictureOrderCount: Int
```

The Picture Order Count, which sets the display order within a GOP.

### <a id="frametype" href="#frametype">`frameType`</a>

```swift
let frameType: String
```

The frame type: "I", "P" or "B".

### <a id="qp" href="#qp">`qp`</a>

```swift
let qp: Double
```

The average QP of the frame.

### <a id="displayorder" href="#displayorder">`displayOrder`</a>

```swift
var displayOrder = 0
```

The position in the video (0, 1, 2, …), computed by [`FrameQuantizationParser`](/CodecLab/en/framequantizationparser/).

### <a id="id" href="#id">`id`</a>

```swift
var id: Int { get }
```

The identifier of the sample: its position in encoding order.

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

- `enum` [`FrameQuantizationParser`](/CodecLab/en/framequantizationparser/)

  The reading of every frame's QP from the data written by the software encoders: x264's debug log and x265's CSV file.

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
