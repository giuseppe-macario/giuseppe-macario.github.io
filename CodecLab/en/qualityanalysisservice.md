---
title: "QualityAnalysisService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityAnalysisService.swift#L22-L318"
---

The quality analysis: the comparison of the encoded video with the original, frame by frame.

```swift
struct QualityAnalysisService
```

## Overview

It counts the frames of the two videos, reads the types and sizes of the encoded frames and computes the three metrics with libvmaf: VMAF, luma PSNR and SSIM. The VMAF model and the upscaling, if any, depend on the resolution (see [`VMAFPlan`](/CodecLab/en/vmafplan/)). It also extracts single frames for the visual comparison.

## Methods

### <a id="analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyze(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyze(
    experiment: EncodingExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onStage: (String) -> Void,
    onVMAFStarted: (_ isProgressDeterminate: Bool) -> Void,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> QualityAnalysisOutput
```

Analyzes the quality of an encoded experiment.

Videos that fit within the 1080p format are upscaled until they fill it before VMAF, as the VMAF v1 model at 3H requires; 4K videos use the v1 model for 4K. VMAF is computed at 10 bits; PSNR and SSIM always stay at the original resolution.

#### Parameters

- `experiment`

  The experiment to analyze.

- `sourceURL`

  The original file.

- `outputURL`

  The encoded file.

- `processControl`

  The control for pausing and cancelling, valid for all the processes of the analysis.

- `elapsedDuration`

  Returns the working time elapsed, excluding pauses.

- `onStage`

  Called at the start of each stage, with the description to show.

- `onVMAFStarted`

  Called at the start of the VMAF calculation, the longest step; it indicates whether the progress will be measurable.

- `onProgress`

  Called with the progress of the VMAF calculation (0–1), from a secondary thread.

#### Returns

The summary and the per-frame values.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if a file has no video or if FFmpeg fails; `CancellationError` if the analysis is cancelled.

## Type methods

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
static func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

Extracts a frame as a PNG image.

#### Parameters

- `url`

  The video file.

- `index`

  The frame number, counted from the start of the video or of the clip, as in libvmaf.

- `clip`

  The clip from which to count; `nil` for the whole file.

#### Returns

The data of the PNG image.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if FFmpeg does not return the frame.

## See Also

### Quality analysis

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
