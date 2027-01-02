---
title: "LibraryView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/LibraryView.swift#L13-L240"
---

La sezione Libreria: i file originali su cui lavorare.

```swift
struct LibraryView: View
```

## Panoramica

A sinistra l'elenco dei file, con «Aggiungi file…» e «Rimuovi file» in cima; si possono anche trascinare i file dal Finder. A destra le informazioni del file selezionato: contenitore, tracce, bitrate e la scansione dei fotogrammi I, P e B. Rimuovere un file non lo cancella dal disco, ma elimina gli esperimenti fatti su di esso, dopo una conferma.

## Proprietà

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Vedi anche

### Sezioni della finestra

- `struct` [`SystemView`](/CodecLab/it/systemview/)

  La sezione Sistema, la prima che si vede: che cosa c'è sul Mac e che cosa serve a CodecLab.

- `struct` [`SourceDetailView`](/CodecLab/it/sourcedetailview/)

  Il dettaglio del file selezionato nella Libreria: contenitore, tracce, bitrate e analisi del video originale.

- `struct` [`MediaDetailsView`](/CodecLab/it/mediadetailsview/)

  Le informazioni su contenitore e tracce di un file, con l'analisi del bitrate (costante o variabile).

- `struct` [`ExperimentsView`](/CodecLab/it/experimentsview/)

  La sezione Esperimenti video: dove si preparano e si lanciano le codifiche.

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
