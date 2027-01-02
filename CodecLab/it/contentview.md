---
title: "ContentView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L73-L247"
---

La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

```swift
struct ContentView: View
```

## Panoramica

Oltre a mostrare le sezioni, la finestra si occupa di ciò che vale per tutte:

- un avviso in cima se mancano FFmpeg, FFprobe o libvmaf, con il collegamento a Sistema;
- la finestra per aggiungere un file alla Libreria;
- i messaggi di errore;
- l'indicatore della coda dei lavori nella barra degli strumenti.

Gestisce anche i collegamenti tra le sezioni, per esempio «Vedi analisi» da un esperimento o «Vedi la relazione su questo file» da un'analisi.

## Proprietà

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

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
