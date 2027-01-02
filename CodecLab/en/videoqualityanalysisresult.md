---
title: "VideoQualityAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L164-L316"
---

The result of a quality analysis: how faithful the encoded video is to the original.

```swift
struct VideoQualityAnalysisResult: Identifiable, Codable
```

## Overview

It contains the averages of VMAF, PSNR and SSIM, the per-frame VMAF statistics (minimum, worst frame), the actual bitrate, the frame structure and a copy of the encoding settings, so the result stays readable even if the experiment changes.

The per-frame values (VMAF, sizes, types) are not here but in a separate file ([`AnalysisFrameData`](/CodecLab/en/analysisframedata/), saved by [`FrameDataStore`](/CodecLab/en/framedatastore/)), read only when the chart along the video is opened: this keeps the list of analyses small even with long videos.

## Initializers

### <a id="init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)" href="#init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)">`init(experiment:report:plan:originalFrameCount:outputFrameCount:analysisDurationSeconds:outputFileSizeBytes:videoBitrateBitsPerSecond:frameTypeSummary:framesPerSecond:)`</a>

```swift
init(
    experiment: EncodingExperiment,
    report: VMAFReport,
    plan: VMAFPlan = VMAFPlan(model: VMAFPlan.defaultModel, scaledWidth: nil, scaledHeight: nil),
    originalFrameCount: Int? = nil,
    outputFrameCount: Int? = nil,
    analysisDurationSeconds: Double,
    outputFileSizeBytes: Int64? = nil,
    videoBitrateBitsPerSecond: Int64? = nil,
    frameTypeSummary: VideoFrameTypeSummary? = nil,
    framesPerSecond: Double? = nil
)
```

Creates the result of an analysis that has just finished.

#### Parameters

- `experiment`

  The analyzed experiment.

- `report`

  The libvmaf report.

- `plan`

  The VMAF model and the upscaling, if any, used.

- `originalFrameCount`

  The number of frames of the original.

- `outputFrameCount`

  The number of frames of the encoded video.

- `analysisDurationSeconds`

  The time taken, in seconds.

- `outputFileSizeBytes`

  The size of the encoded video, in bytes.

- `videoBitrateBitsPerSecond`

  The actual bitrate of the video track.

- `frameTypeSummary`

  How many I, P and B frames the encoded video contains.

- `framesPerSecond`

  The frame rate of the encoded video.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Properties

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

The identifier of the analysis.

### <a id="experimentid" href="#experimentid">`experimentID`</a>

```swift
let experimentID: UUID
```

The analyzed experiment.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
let outputFileName: String
```

The name of the encoded file at the time of the analysis.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

The date of the analysis.

### <a id="analysisdurationseconds" href="#analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
let analysisDurationSeconds: Double
```

The time taken by the analysis, in seconds, excluding pauses.

### <a id="originalframecount" href="#originalframecount">`originalFrameCount`</a>

```swift
let originalFrameCount: Int?
```

The number of frames of the original (or of the clip).

### <a id="outputframecount" href="#outputframecount">`outputFrameCount`</a>

```swift
let outputFrameCount: Int?
```

The number of frames of the encoded video.

### <a id="outputfilesizebytes" href="#outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
let outputFileSizeBytes: Int64?
```

The size of the encoded video, in bytes.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
let videoBitrateBitsPerSecond: Int64?
```

The actual bitrate of the encoded video track, in bits per second: the x-axis of the curves.

### <a id="encodingsettings" href="#encodingsettings">`encodingSettings`</a>

```swift
let encodingSettings: EncodingSettings
```

A copy of the encoding settings, kept together with the result.

### <a id="frametypesummary" href="#frametypesummary">`frameTypeSummary`</a>

```swift
let frameTypeSummary: VideoFrameTypeSummary?
```

How many I, P and B frames the encoded video contains.

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

The number of frames compared.

### <a id="summary" href="#summary">`summary`</a>

```swift
let summary: QualityMetricSummary
```

The averages of VMAF, PSNR-Y and SSIM.

### <a id="vmafframecount" href="#vmafframecount">`vmafFrameCount`</a>

```swift
let vmafFrameCount: Int
```

The number of per-frame VMAF values (saved in [`AnalysisFrameData`](/CodecLab/en/analysisframedata/)).

### <a id="vmafminimum" href="#vmafminimum">`vmafMinimum`</a>

```swift
let vmafMinimum: Double?
```

The VMAF of the worst frame.

### <a id="worstframeindex" href="#worstframeindex">`worstFrameIndex`</a>

```swift
let worstFrameIndex: Int?
```

The frame with the lowest VMAF (counted from the start of the video or of the clip).

### <a id="vmafat1080p" href="#vmafat1080p">`vmafAt1080p`</a>

```swift
let vmafAt1080p: Bool?
```

True if VMAF was computed after upscaling the videos to 1080p, as the model requires (PSNR and SSIM stay at the original resolution). Nil in analyses made before this change.

### <a id="vmafmodel" href="#vmafmodel">`vmafModel`</a>

```swift
let vmafModel: String?
```

The VMAF model used; `nil` in older analyses, which did not record it.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double?
```

The frame rate of the encoded video.

## Enumeration <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Cases of CodingKeys

### <a id="codingkeys/id" href="#codingkeys/id">`id`</a>

```swift
case id
```

### <a id="codingkeys/experimentid" href="#codingkeys/experimentid">`experimentID`</a>

```swift
case experimentID
```

### <a id="codingkeys/outputfilename" href="#codingkeys/outputfilename">`outputFileName`</a>

```swift
case outputFileName
```

### <a id="codingkeys/analyzedat" href="#codingkeys/analyzedat">`analyzedAt`</a>

```swift
case analyzedAt
```

### <a id="codingkeys/analysisdurationseconds" href="#codingkeys/analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
case analysisDurationSeconds
```

### <a id="codingkeys/originalframecount" href="#codingkeys/originalframecount">`originalFrameCount`</a>

```swift
case originalFrameCount
```

### <a id="codingkeys/outputframecount" href="#codingkeys/outputframecount">`outputFrameCount`</a>

```swift
case outputFrameCount
```

### <a id="codingkeys/outputfilesizebytes" href="#codingkeys/outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
case outputFileSizeBytes
```

### <a id="codingkeys/videobitratebitspersecond" href="#codingkeys/videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
case videoBitrateBitsPerSecond
```

### <a id="codingkeys/encodingsettings" href="#codingkeys/encodingsettings">`encodingSettings`</a>

```swift
case encodingSettings
```

### <a id="codingkeys/frametypesummary" href="#codingkeys/frametypesummary">`frameTypeSummary`</a>

```swift
case frameTypeSummary
```

### <a id="codingkeys/comparedframecount" href="#codingkeys/comparedframecount">`comparedFrameCount`</a>

```swift
case comparedFrameCount
```

### <a id="codingkeys/summary" href="#codingkeys/summary">`summary`</a>

```swift
case summary
```

### <a id="codingkeys/vmafframecount" href="#codingkeys/vmafframecount">`vmafFrameCount`</a>

```swift
case vmafFrameCount
```

### <a id="codingkeys/vmafminimum" href="#codingkeys/vmafminimum">`vmafMinimum`</a>

```swift
case vmafMinimum
```

### <a id="codingkeys/worstframeindex" href="#codingkeys/worstframeindex">`worstFrameIndex`</a>

```swift
case worstFrameIndex
```

### <a id="codingkeys/vmafat1080p" href="#codingkeys/vmafat1080p">`vmafAt1080p`</a>

```swift
case vmafAt1080p
```

### <a id="codingkeys/vmafmodel" href="#codingkeys/vmafmodel">`vmafModel`</a>

```swift
case vmafModel
```

### <a id="codingkeys/framespersecond" href="#codingkeys/framespersecond">`framesPerSecond`</a>

```swift
case framesPerSecond
```

## See Also

### Quality analysis

- `struct` [`QualityAnalysisService`](/CodecLab/en/qualityanalysisservice/)

  The quality analysis: the comparison of the encoded video with the original, frame by frame.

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
