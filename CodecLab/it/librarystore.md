---
title: "LibraryStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/LibraryStore.swift#L12-L132"
---

I file originali della Libreria, salvati in `MediaLibrary.json`.

```swift
@MainActor
@Observable
final class LibraryStore
```

## Panoramica

Si occupa di ciò che riguarda solo la Libreria: aggiungere un file (o riconoscerlo se c'è già), aggiornare un elemento, ritrovare la posizione attuale di un file tramite il suo bookmark. Gli errori vengono lanciati: è [`AppViewModel`](/CodecLab/it/appviewmodel/) a mostrarli.

## Inizializzatori

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL)
```

Crea la Libreria, vuota: il contenuto si legge con [`load()`](/CodecLab/it/librarystore/#load%28%29).

#### Parametri

- `directory`

  La cartella dei dati.

## Proprietà

### <a id="items" href="#items">`items`</a>

```swift
private(set) var items: [MediaLibraryItem] = []
```

I file della Libreria, dal più recente.

### <a id="store" href="#store">`store`</a>

```swift
let store: JSONStore<MediaLibraryItem>
```

Il file della Libreria; lo usa anche [`ExperimentRecords`](/CodecLab/it/experimentrecords/) per salvarlo insieme agli esperimenti.

## Metodi

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> String?
```

Legge la Libreria salvata.

#### Restituisce

Un avviso da mostrare, se qualcosa non è stato letto.

### <a id="item(_:)" href="#item(_:)">`item(_:)`</a>

```swift
func item(_ id: UUID?) -> MediaLibraryItem?
```

L'elemento con l'identificativo indicato.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ updated: [MediaLibraryItem]) throws
```

Salva un nuovo elenco e, se il salvataggio riesce, lo adotta.

### <a id="adopt(_:)" href="#adopt(_:)">`adopt(_:)`</a>

```swift
func adopt(_ saved: [MediaLibraryItem])
```

Adotta un elenco già salvato (da una transazione su più archivi).

### <a id="update(_:_:)" href="#update(_:_:)">`update(_:_:)`</a>

```swift
func update(
    _ id: UUID,
    _ change: (inout MediaLibraryItem) -> Void
) throws
```

Modifica un elemento e salva. Se l'elemento non c'è più, non fa nulla.

### <a id="add(_:document:)" href="#add(_:document:)">`add(_:document:)`</a>

```swift
func add(
    _ url: URL,
    document: FFprobeDocument
) throws -> UUID
```

Aggiunge un file alla Libreria, se non c'è già.

Se c'è già, completa i dati del video e la durata che all'importazione non erano stati letti (per esempio con un frame rate sconosciuto, o con una versione precedente dell'app).

#### Parametri

- `url`

  Il file.

- `document`

  Le informazioni lette da FFprobe.

#### Restituisce

L'identificativo dell'elemento, nuovo o esistente.

### <a id="url(for:)" href="#url(for:)">`url(for:)`</a>

```swift
func url(for id: UUID) throws -> URL
```

La posizione attuale di un file della Libreria; salva il bookmark aggiornato, se macOS ne ha dato uno nuovo.

#### Errori

[`MediaLibraryError`](/CodecLab/it/medialibraryerror/) se l'elemento non c'è più o il file non è raggiungibile.

### <a id="reachableurls()" href="#reachableurls()">`reachableURLs()`</a>

```swift
func reachableURLs() -> [URL]
```

Le posizioni attuali di tutti i file della Libreria raggiungibili, senza montare dischi.

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).
