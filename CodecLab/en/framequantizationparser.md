---
title: "FrameQuantizationParser"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L470-L591"
---

The reading of every frame's QP from the data written by the software encoders: x264's debug log and x265's CSV file.

```swift
enum FrameQuantizationParser
```

## Overview

The encoders list the frames in the order in which they encode them, which with B-frames is not the order in which they are seen: the parser puts them back in display order, to align them with VMAF.

## Type methods

### <a id="indisplayorder(_:)" href="#indisplayorder(_:)">`inDisplayOrder(_:)`</a>

```swift
static func inDisplayOrder(_ samples: [FrameQuantizationSample]) -> [FrameQuantizationSample]
```

Puts the frames in the order in which they are shown and numbers their position.

The POC restarts from zero at every IDR (with x264, at every closed GOP): the frames are therefore divided into groups following the encoding order and sorted by POC within each group.

#### Parameters

- `samples`

  The samples, in any order.

#### Returns

The samples in display order, with [`displayOrder`](/CodecLab/en/framequantizationsample/#displayorder) set.

### <a id="parseh264debuglog(_:)" href="#parseh264debuglog(_:)">`parseH264DebugLog(_:)`</a>

```swift
static func parseH264DebugLog(_ log: String) -> [FrameQuantizationSample]
```

Reads the QP from libx264's debug log.

The useful lines look like `frame= 3 QP=24.00 NAL=2 Slice:B Poc:4 …`; the others are ignored.

#### Parameters

- `log`

  The content of the encode's stderr.

#### Returns

The samples, in display order.

### <a id="parsehevccsv(at:)" href="#parsehevccsv(at:)">`parseHEVCCSV(at:)`</a>

```swift
static func parseHEVCCSV(at url: URL) -> [FrameQuantizationSample]
```

Reads the QP from libx265's CSV file, with the columns "Encode Order", "Type", "POC" and "QP".

#### Parameters

- `url`

  The CSV file.

#### Returns

The samples, in display order; an empty list if the file cannot be read or does not have the expected columns.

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

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.
