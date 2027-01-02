---
title: "AnalysisView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AnalysisView.swift#L15-L747"
---

La sezione Analisi qualità: dove si leggono i risultati delle analisi e si confrontano le codifiche.

```swift
struct AnalysisView: View
```

## Panoramica

In cima, per il video scelto, la curva qualità/bitrate di ogni configurazione, con il BD-rate che riassume quanto bitrate risparmia una configurazione rispetto a un'altra. Sotto, una scheda per ogni analisi: le metriche medie, il VMAF, il QP e la dimensione di ogni fotogramma lungo il video, e il confronto visivo di un fotogramma con l'originale. La guida, chiusa all'inizio, spiega parametri di codifica e metriche.

## Proprietà

### <a id="analysistoshowid" href="#analysistoshowid">`analysisToShowID`</a>

```swift
@Binding var analysisToShowID: UUID?
```

L'analisi su cui portarsi all'apertura, da «Vedi analisi» in Esperimenti video; torna `nil` dopo lo scorrimento.

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Apre la sezione Relazione sul file originale indicato.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Proprietà di tipo

### <a id="guidemarkdown" href="#guidemarkdown">`guideMarkdown`</a>

```swift
static var guideMarkdown: String { get }
```

La guida in Markdown, da copiare o salvare.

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

- `struct` [`ExperimentsView`](/CodecLab/it/experimentsview/)

  La sezione Esperimenti video: dove si preparano e si lanciano le codifiche.

- `struct` [`AudioView`](/CodecLab/it/audioview/)

  La sezione Esperimenti audio: quanto pesa la traccia audio di un file a diversi bitrate AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/it/audiopreviewplayer/)

  Riproduce i file .m4a degli esperimenti audio e i file originali, uno alla volta.

- `struct` [`ReportView`](/CodecLab/it/reportview/)

  La sezione Relazioni: il punto d'arrivo del lavoro su un file.

- `struct` [`SearchView`](/CodecLab/it/searchview/)

  La sezione Cerca codifiche: trovare le codifiche scrivendo che cosa si cerca, per esempio «HEVC via hardware con VMAF sopra 90».
