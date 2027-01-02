---
title: "ExperimentsView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/ExperimentsView.swift#L20-L684"
---

La sezione Esperimenti video: dove si preparano e si lanciano le codifiche.

```swift
struct ExperimentsView: View
```

## Panoramica

Si sceglie il file originale e si configurano codec, profilo, encoder, controllo del bitrate, audio ed eventuale spezzone (GOP e, via software, B-frame sulla stessa riga). Poi, con i due pulsanti uno sotto l'altro:

- «Crea esperimento» prepara una singola codifica con le impostazioni scelte;
- «Crea serie hardware / software» prepara fino a otto codifiche, con bitrate adatti al video, per confrontare i due encoder.

Codifiche e analisi partono in coda. Sotto, l'elenco degli esperimenti salvati, con stato, misure, riepilogo della qualità e collegamento all'analisi.

## Proprietà

### <a id="onshowanalysis" href="#onshowanalysis">`onShowAnalysis`</a>

```swift
let onShowAnalysis: (UUID) -> Void
```

Apre la sezione Analisi qualità sull'analisi indicata.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Vedi anche

### Sezioni della finestra

- `struct` [`SystemView`](/CodecLab/it/systemview/)

  La sezione Sistema, la prima che si vede: che cosa c'è sul Mac e che cosa serve a CodecLab.

- `struct` [`LibraryView`](/CodecLab/it/libraryview/)

  La sezione Libreria: i file originali su cui lavorare.

- `struct` [`SourceDetailView`](/CodecLab/it/sourcedetailview/)

  Il dettaglio del file selezionato nella Libreria: contenitore, tracce, bitrate e analisi del video originale.

- `struct` [`MediaDetailsView`](/CodecLab/it/mediadetailsview/)

  Le informazioni su contenitore e tracce di un file, con l'analisi del bitrate (costante o variabile).

- `struct` [`AnalysisView`](/CodecLab/it/analysisview/)

  La sezione Analisi qualità: dove si leggono i risultati delle analisi e si confrontano le codifiche.

- `struct` [`AudioView`](/CodecLab/it/audioview/)

  La sezione Esperimenti audio: quanto pesa la traccia audio di un file a diversi bitrate AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/it/audiopreviewplayer/)

  Riproduce i file .m4a degli esperimenti audio e i file originali, uno alla volta.

- `struct` [`ReportView`](/CodecLab/it/reportview/)

  La sezione Relazioni: il punto d'arrivo del lavoro su un file.

- `struct` [`SearchView`](/CodecLab/it/searchview/)

  La sezione Cerca codifiche: trovare le codifiche scrivendo che cosa si cerca, per esempio «HEVC via hardware con VMAF sopra 90».
