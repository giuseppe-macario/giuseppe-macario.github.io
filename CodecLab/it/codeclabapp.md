---
title: "CodecLabApp"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L12-L40"
---

Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

```swift
@main
struct CodecLabApp: App
```

## Panoramica

Crea una sola volta lo stato condiviso, [`AppViewModel`](/CodecLab/it/appviewmodel/), e lo passa a tutte le finestre, così ogni sezione vede gli stessi file, esperimenti e analisi. Aggiunge anche il comando Archivio › Aggiungi file… (⌘O).

## Proprietà

### <a id="body" href="#body">`body`</a>

```swift
var body: some Scene { get }
```

## Vedi anche

### L'app e il suo stato

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).
