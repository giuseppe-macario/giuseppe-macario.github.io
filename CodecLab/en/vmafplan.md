---
title: "VMAFPlan"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L98-L153"
---

The VMAF model used and the change of resolution, if any, before the calculation.

```swift
struct VMAFPlan: Equatable
```

## Overview

CodecLab uses Netflix's VMAF v1 models (June 2026). The default model is calibrated for a 1080p video watched from three times the height of the screen (3H): videos that fit within a 1920×1080 box (1080×1920 if vertical) are upscaled until they fill it, without distortion. 4K videos use the model for 4K watched up close (1.5H), at their own resolution.

VMAF is always computed at 10 bits, as Netflix recommends for the v1 models.

## Properties

### <a id="model" href="#model">`model`</a>

```swift
let model: String
```

The model to use.

### <a id="scaledwidth" href="#scaledwidth">`scaledWidth`</a>

```swift
let scaledWidth: Int?
```

The width to which the two videos are brought before VMAF; `nil` to leave them as they are.

### <a id="scaledheight" href="#scaledheight">`scaledHeight`</a>

```swift
let scaledHeight: Int?
```

The height to which the two videos are brought before VMAF; `nil` to leave them as they are.

### <a id="scalefilter" href="#scalefilter">`scaleFilter`</a>

```swift
var scaleFilter: String? { get }
```

FFmpeg's `scale` filter, bicubic as recommended for VMAF; `nil` with no change of resolution.

### <a id="isupscaled" href="#isupscaled">`isUpscaled`</a>

```swift
var isUpscaled: Bool { get }
```

True if the videos are upscaled before VMAF.

## Type properties

### <a id="defaultmodel" href="#defaultmodel">`defaultModel`</a>

```swift
static let defaultModel = "vmaf_v1.0.16_3d0h"
```

libvmaf's default model: VMAF v1, 1080p viewed at 3H, scores from 0 to 100.

### <a id="model4k" href="#model4k">`model4K`</a>

```swift
static let model4K = "vmaf_v1.0.16_1d5h_2160"
```

libvmaf's model for 4K videos: VMAF v1, 2160p viewed at 1.5H, scores from 0 to 100.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
static let pixelFormat = "yuv420p10le"
```

The pixel format in which VMAF is computed: 10 bits, as recommended for the v1 models.

## Type methods

### <a id="forvideo(width:height:)" href="#forvideo(width:height:)">`forVideo(width:height:)`</a>

```swift
static func forVideo(
    width: Int?,
    height: Int?
) -> VMAFPlan
```

Chooses model and resolution for a video.

#### Parameters

- `width`

  The width of the encoded video.

- `height`

  The height of the encoded video.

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
