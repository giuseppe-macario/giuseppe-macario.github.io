---
title: "StorageLocation"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L9-L14"
---

Dove CodecLab conserva i propri dati.

```swift
enum StorageLocation
```

## Proprietà di tipo

### <a id="defaultdirectory" href="#defaultdirectory">`defaultDirectory`</a>

```swift
static var defaultDirectory: URL { get }
```

La cartella dei dati: ~/Library/Application Support/CodecLab.

## Vedi anche

### Salvataggio

- `class` [`JSONStore`](/CodecLab/it/jsonstore/)

  Un elenco di elementi salvato in un file JSON: è il modo in cui CodecLab conserva i dati tra un avvio e l'altro.

- `struct` [`PersistenceTransaction`](/CodecLab/it/persistencetransaction/)

  Più salvataggi che riescono tutti o nessuno: se uno fallisce, quelli già fatti vengono annullati riscrivendo il contenuto precedente.

- `class` [`FrameDataStore`](/CodecLab/it/framedatastore/)

  I valori di ogni fotogramma, in file separati dagli elenchi principali.
