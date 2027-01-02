---
title: "PersistenceTransaction"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L249-L277"
---

Several saves that all succeed or none does: if one fails, those already done are undone by rewriting the previous content.

```swift
struct PersistenceTransaction
```

## Overview

It is needed where an operation touches several files, for example deleting a Library file with its video experiments, the analyses and the audio experiments: no half-finished data must remain.

## Methods

### <a id="save(_:in:previous:)" href="#save(_:in:previous:)">`save(_:in:previous:)`</a>

```swift
mutating func save<Element>(
    _ elements: [Element],
    in store: JSONStore<Element>,
    previous: [Element]
) throws
```

Saves a list, remembering the previous one, to be rewritten if the transaction fails.

#### Parameters

- `elements`

  The new content.

- `store`

  The store.

- `previous`

  The current content, to restore if there is an error.

## Type methods

### <a id="perform(_:)" href="#perform(_:)">`perform(_:)`</a>

```swift
static func perform(_ body: (inout PersistenceTransaction) throws -> Void) throws
```

Runs the saves described by `body`; if one fails, it undoes those already done and rethrows the error.

## See Also

### Saving

- `class` [`JSONStore`](/CodecLab/en/jsonstore/)

  A list of items saved in a JSON file: it is how CodecLab keeps data from one launch to the next.

- `class` [`FrameDataStore`](/CodecLab/en/framedatastore/)

  The per-frame values, in files separate from the main lists.

- `enum` [`StorageLocation`](/CodecLab/en/storagelocation/)

  Where CodecLab keeps its data.
