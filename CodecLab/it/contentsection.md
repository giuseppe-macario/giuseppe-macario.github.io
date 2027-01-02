---
title: "ContentSection"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L46-L61"
---

Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

```swift
enum ContentSection: Hashable
```

## Panoramica

Si parte da Sistema (gli strumenti installati) e Libreria (i file originali), si prosegue con gli esperimenti video e audio e con l'analisi della qualità, e si arriva alle relazioni e alla ricerca.

## Casi

### <a id="library" href="#library">`library`</a>

```swift
case library
```

I file importati e le loro informazioni.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
case experiments
```

Gli esperimenti video: configurazione, codifica, serie di confronto.

### <a id="analysis" href="#analysis">`analysis`</a>

```swift
case analysis
```

L'analisi qualità: metriche, curve, fotogrammi peggiori.

### <a id="audio" href="#audio">`audio`</a>

```swift
case audio
```

Gli esperimenti audio.

### <a id="search" href="#search">`search`</a>

```swift
case search
```

La ricerca a parole tra esperimenti, analisi e relazioni, con Apple Intelligence.

### <a id="report" href="#report">`report`</a>

```swift
case report
```

La relazione su un file originale: il punto d'arrivo del lavoro.

### <a id="system" href="#system">`system`</a>

```swift
case system
```

Il Mac in uso e lo stato di FFmpeg e dei suoi componenti; è la sezione iniziale.

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).
