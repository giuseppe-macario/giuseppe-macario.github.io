---
title: "FrameDataStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FrameDataStore.swift#L18-L104"
---

The per-frame values, in files separate from the main lists.

```swift
final class FrameDataStore
```

## Overview

A ten-minute video has tens of thousands of frames: keeping their values in the lists of analyses and experiments would make them huge, to be read in full at launch and rewritten at every change. Here, instead, every analysis and every encode has its own file, in the `FrameData` folder of CodecLab's data:

- `analysis-<id>.json`: VMAF, sizes and types of the frames of an analysis ([`AnalysisFrameData`](/CodecLab/en/analysisframedata/));
- `encoding-<id>.json`: the QP of every frame of an experiment's software encode.

Reading takes place off the main thread.

## Initializers

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL = StorageLocation.defaultDirectory)
```

Creates the store.

#### Parameters

- `directory`

  CodecLab's data folder; the files are in its `FrameData` subfolder.

## Properties

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

The folder of the files.

## Methods

### <a id="saveanalysisframes(_:for:)" href="#saveanalysisframes(_:for:)">`saveAnalysisFrames(_:for:)`</a>

```swift
func saveAnalysisFrames(
    _ frames: AnalysisFrameData,
    for analysisID: UUID
) throws
```

Saves the per-frame values of an analysis.

### <a id="savequantization(_:forexperiment:)" href="#savequantization(_:forexperiment:)">`saveQuantization(_:forExperiment:)`</a>

```swift
func saveQuantization(
    _ samples: [FrameQuantizationSample],
    forExperiment experimentID: UUID
) throws
```

Saves the per-frame QP of an experiment's encode; an empty list deletes the file.

### <a id="removeanalysisframes(_:)" href="#removeanalysisframes(_:)">`removeAnalysisFrames(_:)`</a>

```swift
func removeAnalysisFrames(_ analysisID: UUID)
```

Deletes the per-frame values of an analysis. A file that is already missing is not an error.

### <a id="removequantization(forexperiment:)" href="#removequantization(forexperiment:)">`removeQuantization(forExperiment:)`</a>

```swift
func removeQuantization(forExperiment experimentID: UUID)
```

Deletes the per-frame QP of an experiment's encode. A file that is already missing is not an error.

### <a id="hasanalysisframes(_:)" href="#hasanalysisframes(_:)">`hasAnalysisFrames(_:)`</a>

```swift
func hasAnalysisFrames(_ analysisID: UUID) -> Bool
```

True if the analysis has saved per-frame values.

### <a id="analysisframes(_:)" href="#analysisframes(_:)">`analysisFrames(_:)`</a>

```swift
func analysisFrames(_ analysisID: UUID) async -> AnalysisFrameData?
```

The per-frame values of an analysis, read off the main thread.

#### Returns

The values, or `nil` if the file is missing or cannot be read.

### <a id="quantization(forexperiment:)" href="#quantization(forexperiment:)">`quantization(forExperiment:)`</a>

```swift
func quantization(forExperiment experimentID: UUID) async -> [FrameQuantizationSample]?
```

The per-frame QP of an experiment's encode, read off the main thread.

#### Returns

The samples, or `nil` if the encode does not have them (for example, VideoToolbox).

## See Also

### Saving

- `class` [`JSONStore`](/CodecLab/en/jsonstore/)

  A list of items saved in a JSON file: it is how CodecLab keeps data from one launch to the next.

- `struct` [`PersistenceTransaction`](/CodecLab/en/persistencetransaction/)

  Several saves that all succeed or none does: if one fails, those already done are undone by rewriting the previous content.

- `enum` [`StorageLocation`](/CodecLab/en/storagelocation/)

  Where CodecLab keeps its data.
