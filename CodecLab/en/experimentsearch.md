---
title: "ExperimentSearch"
description: "The search in words of Search encodes: it turns a sentence such as “hardware HEVC with VMAF above 90” into a filter (ExperimentSearchFilter)."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L142-L641"
---

The search in words of Search encodes: it turns a sentence such as «HEVC via hardware su Sintel con VMAF sopra 90» (hardware HEVC on Sintel with VMAF above 90) into a filter ([`ExperimentSearchFilter`](/CodecLab/en/experimentsearchfilter/)).

```swift
enum ExperimentSearch
```

## Overview

The sentence is interpreted by the code, with a small, closed Italian vocabulary: names of the videos, codecs, encoders, bitrate in kb/s or Mb/s, mean and minimum VMAF, and the words that indicate the direction («sopra» above, «sotto» below, «tra … e …» between … and …). If even a single unknown word remains, the sentence is not half used: Apple Intelligence, if available, rewrites it with CodecLab's vocabulary, the rewriting is shown to the user and the code interprets it like any other sentence. No number in the results goes through the language model.

## Type properties

### <a id="isappleintelligenceavailable" href="#isappleintelligenceavailable">`isAppleIntelligenceAvailable`</a>

```swift
static var isAppleIntelligenceAvailable: Bool { get }
```

True if Apple Intelligence is available on this Mac.

### <a id="languagemodeldetail" href="#languagemodeldetail">`languageModelDetail`</a>

```swift
static var languageModelDetail: String { get }
```

The characteristics of the model, requested from Foundation Models, for the System section: for example "Foundation Models · contesto di 8192 token · 16 lingue, italiano compreso · macOS 27.2.1" (8192-token context, 16 languages including Italian).

The model does not declare a version number: it is the one included in macOS, whose version is given.

### <a id="unavailablereason" href="#unavailablereason">`unavailableReason`</a>

```swift
static var unavailableReason: String { get }
```

The reason why Apple Intelligence is not available, to show to the user.

## Type methods

### <a id="interpret(_:sourcenames:)" href="#interpret(_:sourcenames:)">`interpret(_:sourceNames:)`</a>

```swift
static func interpret(
    _ query: String,
    sourceNames: [String]
) -> Interpretation
```

Interprets a sentence with CodecLab's vocabulary.

#### Parameters

- `query`

  The user's sentence.

- `sourceNames`

  The names of the original videos in the Library.

#### Returns

The filter and the unrecognized words.

### <a id="reconciled(_:query:sourcenames:)" href="#reconciled(_:query:sourcenames:)">`reconciled(_:query:sourceNames:)`</a>

```swift
static func reconciled(
    _ rewritten: ExperimentSearchFilter,
    query: String,
    sourceNames: [String]
) -> ExperimentSearchFilter
```

The final filter of a search rephrased by Apple Intelligence, corrected by the code.

The model sometimes adds conditions that were not requested (for example, a codec copied from the pattern of an example in the prompt) and sometimes forgets some (for example, "hardware"). Two corrections, which do not depend on the model, concern video, codec and type of encoder:

- a condition stays only if the sentence contains a word that names it, even with a typo;
- a condition that the code recognized in the sentence, and that the model omitted, is put back; but not if the sentence contains a negation, because "non hardware" (not hardware) does not mean "hardware".

The conditions on numbers (bitrate and VMAF) stay those of the rephrasing: the prompt also asks for expressions such as "due mega" (two megs) or "buona qualità" (good quality) to be translated into numbers.

#### Parameters

- `rewritten`

  The filter derived from the rephrasing.

- `query`

  The sentence typed by the user.

- `sourceNames`

  The names of the original videos in the Library.

#### Returns

The filter to use.

### <a id="phrase(for:sourcenames:)" href="#phrase(for:sourcenames:)">`phrase(for:sourceNames:)`</a>

```swift
static func phrase(
    for filter: ExperimentSearchFilter,
    sourceNames: [String]
) -> String
```

The filter written as a search sentence, for example "HEVC hardware su Sintel sotto 1 Mb/s" (hardware HEVC on Sintel below 1 Mb/s): it is the sentence shown after a rephrasing, and it always matches the tags.

Reading it again with [`interpret(_:sourceNames:)`](/CodecLab/en/experimentsearch/#interpret%28_:sourcenames:%29) gives the same filter.

#### Parameters

- `filter`

  The filter.

- `sourceNames`

  The names of the original videos in the Library, used to name the video with one of its words.

### <a id="resembles(_:_:)" href="#resembles(_:_:)">`resembles(_:_:)`</a>

```swift
nonisolated static func resembles(
    _ word: String,
    _ keyword: String
) -> Bool
```

True if a word of the sentence is the keyword, even with a typo or with digits in place of letters ("s0ftwar3" for "software").

Short keywords or those with digits ("avc", "h264") must match exactly: with one different letter they would already be another word.

### <a id="normalized(_:)" href="#normalized(_:)">`normalized(_:)`</a>

```swift
static func normalized(_ text: String) -> String
```

The sentence in lowercase, without accents and with common expressions reduced to one word: "H.264" → "h264", "H.265" → "hevc", "kb/s" → "kbps", "Mb/s" → "mbps", "1,5" → "1.5", "≥" → "sopra".

### <a id="tokens(of:)" href="#tokens(of:)">`tokens(of:)`</a>

```swift
static func tokens(of text: String) -> [String]
```

The words of an already normalized sentence: letters and digits, and numbers with a decimal point.

### <a id="identifyingword(of:among:)" href="#identifyingword(of:among:)">`identifyingWord(of:among:)`</a>

```swift
static func identifyingWord(
    of sourceName: String,
    among sourceNames: [String]
) -> String?
```

The word with which a video can be named in the search, for example "Sintel" for "sintel_1080p.mov"; `nil` if the name has no words that distinguish it from the other videos.

### <a id="rewrite(_:sourcenames:)" href="#rewrite(_:sourcenames:)">`rewrite(_:sourceNames:)`</a>

```swift
static func rewrite(
    _ query: String,
    sourceNames: [String]
) async throws -> String
```

Has Apple Intelligence rewrite a sentence with CodecLab's vocabulary.

The model returns only a sentence, which the code then interprets and which is shown to the user: an error is visible and never enters the numbers.

#### Parameters

- `query`

  The user's sentence.

- `sourceNames`

  The names of the original videos in the Library.

#### Returns

The rewritten sentence, on one line.

## Structure <a id="interpretation" href="#interpretation">`Interpretation`</a>

```swift
struct Interpretation: Equatable
```

The result of interpreting a sentence.

## Properties of Interpretation

### <a id="interpretation/filter" href="#interpretation/filter">`filter`</a>

```swift
var filter = ExperimentSearchFilter()
```

The filter derived from the recognized words.

### <a id="interpretation/unknownwords" href="#interpretation/unknownwords">`unknownWords`</a>

```swift
var unknownWords: [String] = []
```

The words the code did not recognize, in sentence order.

### <a id="interpretation/iscomplete" href="#interpretation/iscomplete">`isComplete`</a>

```swift
var isComplete: Bool { get }
```

True if every word of the sentence was recognized.

## See Also

### Search

- `struct` [`ExperimentSearchFilter`](/CodecLab/en/experimentsearchfilter/)

  The filter of Search encodes: the conditions an encode must meet to appear among the results.
