---
title: "ExperimentSearchFilter"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L20-L129"
---

The filter of Search encodes: the conditions an encode must meet to appear among the results.

```swift
struct ExperimentSearchFilter: Equatable
```

## Overview

Every field is optional: video, codec, encoder, bitrate range, mean VMAF and minimum VMAF. The fields that are set appear as tags above the results, and a tag's ✕ removes that condition. The comparison with the encodes is always done by the code, with the measured values.

## Properties

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
var sourceName: String?
```

A part of the name of the original video.

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec?
```

The codec.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend?
```

The type of encoder.

### <a id="minimumbitratekbps" href="#minimumbitratekbps">`minimumBitrateKbps`</a>

```swift
var minimumBitrateKbps: Double?
```

The minimum bitrate, in kb/s: the target for bitrate-based encodes, the measured one for CRF and QP.

### <a id="maximumbitratekbps" href="#maximumbitratekbps">`maximumBitrateKbps`</a>

```swift
var maximumBitrateKbps: Double?
```

The maximum bitrate, in kb/s.

### <a id="minimummeanvmaf" href="#minimummeanvmaf">`minimumMeanVMAF`</a>

```swift
var minimumMeanVMAF: Double?
```

The minimum mean VMAF.

### <a id="maximummeanvmaf" href="#maximummeanvmaf">`maximumMeanVMAF`</a>

```swift
var maximumMeanVMAF: Double?
```

The maximum mean VMAF.

### <a id="minimumlowestvmaf" href="#minimumlowestvmaf">`minimumLowestVMAF`</a>

```swift
var minimumLowestVMAF: Double?
```

The lowest minimum VMAF (worst frame) allowed.

### <a id="maximumlowestvmaf" href="#maximumlowestvmaf">`maximumLowestVMAF`</a>

```swift
var maximumLowestVMAF: Double?
```

The highest minimum VMAF (worst frame) allowed.

### <a id="isempty" href="#isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

True if no field filters.

### <a id="needsanalysis" href="#needsanalysis">`needsAnalysis`</a>

```swift
var needsAnalysis: Bool { get }
```

True if the filter concerns measured values: in that case analyzed experiments are needed.

### <a id="labels" href="#labels">`labels`</a>

```swift
var labels: [Tag] { get }
```

The tags shown above the results, in field order.

## Methods

### <a id="remove(_:)" href="#remove(_:)">`remove(_:)`</a>

```swift
mutating func remove(_ field: Field)
```

Removes a field from the filter (a tag's ✕).

### <a id="matches(settings:sourcename:measuredkbps:meanvmaf:lowestvmaf:)" href="#matches(settings:sourcename:measuredkbps:meanvmaf:lowestvmaf:)">`matches(settings:sourceName:measuredKbps:meanVMAF:lowestVMAF:)`</a>

```swift
func matches(
    settings: EncodingSettings,
    sourceName: String,
    measuredKbps: Double?,
    meanVMAF: Double?,
    lowestVMAF: Double?
) -> Bool
```

True if an experiment meets the filter.

#### Parameters

- `settings`

  The encoding settings.

- `sourceName`

  The name of the original video.

- `measuredKbps`

  The measured video bitrate, in kb/s; `nil` if not encoded yet.

- `meanVMAF`

  The mean VMAF of the latest analysis; `nil` if not analyzed.

- `lowestVMAF`

  The VMAF of the worst frame.

## Enumeration <a id="field" href="#field">`Field`</a>

```swift
enum Field: CaseIterable, Hashable
```

The fields of the filter, one per tag.

## Cases of Field

### <a id="field/source" href="#field/source">`source`</a>

```swift
case source
```

### <a id="field/codec" href="#field/codec">`codec`</a>

```swift
case codec
```

### <a id="field/backend" href="#field/backend">`backend`</a>

```swift
case backend
```

### <a id="field/minimumbitrate" href="#field/minimumbitrate">`minimumBitrate`</a>

```swift
case minimumBitrate
```

### <a id="field/maximumbitrate" href="#field/maximumbitrate">`maximumBitrate`</a>

```swift
case maximumBitrate
```

### <a id="field/minimummeanvmaf" href="#field/minimummeanvmaf">`minimumMeanVMAF`</a>

```swift
case minimumMeanVMAF
```

### <a id="field/maximummeanvmaf" href="#field/maximummeanvmaf">`maximumMeanVMAF`</a>

```swift
case maximumMeanVMAF
```

### <a id="field/minimumlowestvmaf" href="#field/minimumlowestvmaf">`minimumLowestVMAF`</a>

```swift
case minimumLowestVMAF
```

### <a id="field/maximumlowestvmaf" href="#field/maximumlowestvmaf">`maximumLowestVMAF`</a>

```swift
case maximumLowestVMAF
```

## Structure <a id="tag" href="#tag">`Tag`</a>

```swift
struct Tag: Hashable
```

A tag: the field and the text shown.

## Properties of Tag

### <a id="tag/field" href="#tag/field">`field`</a>

```swift
let field: Field
```

### <a id="tag/text" href="#tag/text">`text`</a>

```swift
let text: String
```

## See Also

### Search

- `enum` [`ExperimentSearch`](/CodecLab/en/experimentsearch/)

  The search in words of Search encodes: it turns a sentence such as «HEVC via hardware su Sintel con VMAF sopra 90» (hardware HEVC on Sintel with VMAF above 90) into a filter ([`ExperimentSearchFilter`](/CodecLab/en/experimentsearchfilter/)).
