---
title: "JSONStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L35-L220"
---

A list of items saved in a JSON file: it is how CodecLab keeps data from one launch to the next.

```swift
final class JSONStore<Element: Codable>
```

## Overview

Library, video and audio experiments and analyses each have their own file, in the Application Support folder. Every save rewrites the whole file, atomically: if the app closes halfway, the previous version remains. The per-frame values, which are the heavy part, are in separate files (see [`FrameDataStore`](/CodecLab/en/framedatastore/)), so these files stay small.

The file contains the version number of the format ([`currentSchemaVersion`](/CodecLab/en/jsonstore/#currentschemaversion)):

```json
{ "schemaVersion": 2, "items": [ … ] }
```

Files from earlier versions (a simple list, version 1) can still be read.

Reading is tolerant: if some items cannot be read, the others are loaded and an intact copy of the file is set aside, so nothing is lost. A completely unreadable file is set aside and the app starts again from an empty list. A file written by a more recent version of CodecLab is read but not overwritten.

## Initializers

### <a id="init(filename:directory:)" href="#init(filename:directory:)">`init(fileName:directory:)`</a>

```swift
init(
    fileName: String,
    directory: URL = StorageLocation.defaultDirectory
)
```

Creates a store; the file is read only by [`load()`](/CodecLab/en/jsonstore/#load%28%29) or [`loadReport()`](/CodecLab/en/jsonstore/#loadreport%28%29).

#### Parameters

- `fileName`

  The name of the file.

- `directory`

  The folder of the file: ~/Library/Application Support/CodecLab, or another one for tests.

## Properties

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

The name of the file, for example "EncodingExperiments.json".

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

The folder of the file.

### <a id="isreadonly" href="#isreadonly">`isReadOnly`</a>

```swift
private(set) var isReadOnly = false
```

True if the file must not be overwritten: unreadable and impossible to set aside, or written by a more recent version of the app.

## Type properties

### <a id="currentschemaversion" href="#currentschemaversion">`currentSchemaVersion`</a>

```swift
static var currentSchemaVersion: Int { get }
```

The version of the format written by this version of the app.

## Methods

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() throws -> [Element]
```

Reads the saved items.

#### Returns

The readable items, or an empty list if the file does not exist.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if the file cannot be read at all (in which case it is set aside).

### <a id="loadreport()" href="#loadreport()">`loadReport()`</a>

```swift
func loadReport() throws -> LoadReport
```

Reads the saved items, with the format version and any problems.

#### Returns

The readable items and what did not go as expected.

#### Throws

[`AppError`](/CodecLab/en/apperror/) if the file cannot be read at all (in which case it is set aside).

### <a id="preventsaving()" href="#preventsaving()">`preventSaving()`</a>

```swift
func preventSaving()
```

Prevents the file from being overwritten from now on, for example when its conversion from an earlier format failed and a save would lose part of it.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ elements: [Element]) throws
```

Saves the items, creating the folder if needed.

#### Parameters

- `elements`

  The complete list to save.

#### Throws

An error if writing fails, or [`AppError`](/CodecLab/en/apperror/) if the file must not be overwritten.

## Structure <a id="loadreport" href="#loadreport">`LoadReport`</a>

```swift
struct LoadReport
```

The result of a read.

## Properties of LoadReport

### <a id="loadreport/elements" href="#loadreport/elements">`elements`</a>

```swift
var elements: [Element]
```

The items read.

### <a id="loadreport/schemaversion" href="#loadreport/schemaversion">`schemaVersion`</a>

```swift
var schemaVersion: Int
```

The format version of the file read (1 for files with no version number).

### <a id="loadreport/warning" href="#loadreport/warning">`warning`</a>

```swift
var warning: String?
```

What did not go as expected, to show to the user; `nil` if the read is complete.

### <a id="loadreport/data" href="#loadreport/data">`data`</a>

```swift
var data: Data?
```

The content of the file, for conversions from earlier formats; `nil` if there was no file.

## See Also

### Saving

- `struct` [`PersistenceTransaction`](/CodecLab/en/persistencetransaction/)

  Several saves that all succeed or none does: if one fails, those already done are undone by rewriting the previous content.

- `class` [`FrameDataStore`](/CodecLab/en/framedatastore/)

  The per-frame values, in files separate from the main lists.

- `enum` [`StorageLocation`](/CodecLab/en/storagelocation/)

  Where CodecLab keeps its data.
