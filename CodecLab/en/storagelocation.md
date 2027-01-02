---
title: "StorageLocation"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L9-L14"
---

Where CodecLab keeps its data.

```swift
enum StorageLocation
```

## Type properties

### <a id="defaultdirectory" href="#defaultdirectory">`defaultDirectory`</a>

```swift
static var defaultDirectory: URL { get }
```

The data folder: ~/Library/Application Support/CodecLab.

## See Also

### Saving

- `class` [`JSONStore`](/CodecLab/en/jsonstore/)

  A list of items saved in a JSON file: it is how CodecLab keeps data from one launch to the next.

- `struct` [`PersistenceTransaction`](/CodecLab/en/persistencetransaction/)

  Several saves that all succeed or none does: if one fails, those already done are undone by rewriting the previous content.

- `class` [`FrameDataStore`](/CodecLab/en/framedatastore/)

  The per-frame values, in files separate from the main lists.
