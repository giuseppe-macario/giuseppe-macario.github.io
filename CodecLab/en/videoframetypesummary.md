---
title: "VideoFrameTypeSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L293-L328"
---

How many I, P and B frames a video contains.

```swift
struct VideoFrameTypeSummary: Codable, Equatable, Sendable
```

## Overview

I frames are complete images; P and B frames are built from other frames and cost much less. The proportion tells how the encoder structured the video: for example, VideoToolbox usually does not use B frames.

## Initializers

### <a id="init(frametypes:)" href="#init(frametypes:)">`init(frameTypes:)`</a>

```swift
init(frameTypes: [String])
```

Counts the frames of each type.

#### Parameters

- `frameTypes`

  The type of each frame: "I", "P", "B" or other.

## Properties

### <a id="iframes" href="#iframes">`iFrames`</a>

```swift
let iFrames: Int
```

The I frames, encoded with no references to others.

### <a id="pframes" href="#pframes">`pFrames`</a>

```swift
let pFrames: Int
```

The P frames, predicted from previous frames.

### <a id="bframes" href="#bframes">`bFrames`</a>

```swift
let bFrames: Int
```

The B frames, predicted from previous and following frames.

### <a id="otherframes" href="#otherframes">`otherFrames`</a>

```swift
let otherFrames: Int
```

The frames of a different or unknown type.

### <a id="totalframes" href="#totalframes">`totalFrames`</a>

```swift
var totalFrames: Int { get }
```

The total number of frames.

### <a id="ipercentage" href="#ipercentage">`iPercentage`</a>

```swift
var iPercentage: Double { get }
```

The percentage of I frames (0–100).

### <a id="ppercentage" href="#ppercentage">`pPercentage`</a>

```swift
var pPercentage: Double { get }
```

The percentage of P frames (0–100).

### <a id="bpercentage" href="#bpercentage">`bPercentage`</a>

```swift
var bPercentage: Double { get }
```

The percentage of B frames (0–100).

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

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.
