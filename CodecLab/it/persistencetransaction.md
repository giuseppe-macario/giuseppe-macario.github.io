---
title: "PersistenceTransaction"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L249-L277"
---

Più salvataggi che riescono tutti o nessuno: se uno fallisce, quelli già fatti vengono annullati riscrivendo il contenuto precedente.

```swift
struct PersistenceTransaction
```

## Panoramica

Serve dove un'operazione tocca più file, per esempio l'eliminazione di un file della Libreria con i suoi esperimenti video, le analisi e gli esperimenti audio: non devono restare dati a metà.

## Metodi

### <a id="save(_:in:previous:)" href="#save(_:in:previous:)">`save(_:in:previous:)`</a>

```swift
mutating func save<Element>(
    _ elements: [Element],
    in store: JSONStore<Element>,
    previous: [Element]
) throws
```

Salva un elenco ricordando quello precedente, da riscrivere se la transazione fallisce.

#### Parametri

- `elements`

  Il nuovo contenuto.

- `store`

  L'archivio.

- `previous`

  Il contenuto attuale, da ripristinare in caso di errore.

## Metodi di tipo

### <a id="perform(_:)" href="#perform(_:)">`perform(_:)`</a>

```swift
static func perform(_ body: (inout PersistenceTransaction) throws -> Void) throws
```

Esegue i salvataggi descritti da `body`; se uno fallisce, annulla quelli già fatti e rilancia l'errore.

## Vedi anche

### Salvataggio

- `class` [`JSONStore`](/CodecLab/it/jsonstore/)

  Un elenco di elementi salvato in un file JSON: è il modo in cui CodecLab conserva i dati tra un avvio e l'altro.

- `class` [`FrameDataStore`](/CodecLab/it/framedatastore/)

  I valori di ogni fotogramma, in file separati dagli elenchi principali.

- `enum` [`StorageLocation`](/CodecLab/it/storagelocation/)

  Dove CodecLab conserva i propri dati.
