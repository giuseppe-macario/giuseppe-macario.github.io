---
title: "AudioView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AudioView.swift#L15-L429"
---

La sezione Esperimenti audio: quanto pesa la traccia audio di un file a diversi bitrate AAC.

```swift
struct AudioView: View
```

## Panoramica

«Crea serie audio» codifica la traccia con i due encoder AAC (FFmpeg e Apple) a cinque bitrate. Per ogni codifica si vedono il bitrate effettivo, la dimensione e il tempo, e, se il file ha anche un video, quanto l'audio pesa sul file completo. La qualità dell'audio non viene misurata, perché FFmpeg non ha una metrica percettiva per l'audio: ogni file codificato si può però ascoltare, e confrontare con l'originale, per giudicarla a orecchio ([`AudioPreviewPlayer`](/CodecLab/it/audiopreviewplayer/)).

## Proprietà

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Apre la relazione su un file originale.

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

- `struct` [`ExperimentsView`](/CodecLab/it/experimentsview/)

  La sezione Esperimenti video: dove si preparano e si lanciano le codifiche.

- `struct` [`AnalysisView`](/CodecLab/it/analysisview/)

  La sezione Analisi qualità: dove si leggono i risultati delle analisi e si confrontano le codifiche.

- `class` [`AudioPreviewPlayer`](/CodecLab/it/audiopreviewplayer/)

  Riproduce i file .m4a degli esperimenti audio e i file originali, uno alla volta.

- `struct` [`ReportView`](/CodecLab/it/reportview/)

  La sezione Relazioni: il punto d'arrivo del lavoro su un file.

- `struct` [`SearchView`](/CodecLab/it/searchview/)

  La sezione Cerca codifiche: trovare le codifiche scrivendo che cosa si cerca, per esempio «HEVC via hardware con VMAF sopra 90».
