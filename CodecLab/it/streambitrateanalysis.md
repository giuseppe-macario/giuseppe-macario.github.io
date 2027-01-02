---
title: "StreamBitrateAnalysis"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L267-L284"
---

L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

```swift
struct StreamBitrateAnalysis: Sendable
```

## Panoramica

La mostra la Libreria nel dettaglio del file. Sapere se l'originale è a bitrate costante o variabile aiuta a interpretare i confronti.

## Proprietà

### <a id="streamindex" href="#streamindex">`streamIndex`</a>

```swift
let streamIndex: Int
```

La posizione della traccia nel contenitore.

### <a id="mode" href="#mode">`mode`</a>

```swift
let mode: StreamBitrateMode
```

Costante, variabile o indeterminato.

### <a id="classificationmethod" href="#classificationmethod">`classificationMethod`</a>

```swift
let classificationMethod: StreamBitrateClassificationMethod
```

Come è stata ottenuta la classificazione.

### <a id="averagebitratebitspersecond" href="#averagebitratebitspersecond">`averageBitRateBitsPerSecond`</a>

```swift
let averageBitRateBitsPerSecond: Int64?
```

Il bitrate medio misurato, in bit al secondo.

### <a id="sampleddurationseconds" href="#sampleddurationseconds">`sampledDurationSeconds`</a>

```swift
let sampledDurationSeconds: Double
```

La durata analizzata, in secondi.

### <a id="coefficientofvariation" href="#coefficientofvariation">`coefficientOfVariation`</a>

```swift
let coefficientOfVariation: Double?
```

La variabilità del bitrate tra le finestre di 5 secondi (deviazione standard / media).

### <a id="analyzedwindowcount" href="#analyzedwindowcount">`analyzedWindowCount`</a>

```swift
let analyzedWindowCount: Int
```

Il numero di finestre di 5 secondi analizzate.

### <a id="analyzedframecount" href="#analyzedframecount">`analyzedFrameCount`</a>

```swift
let analyzedFrameCount: Int
```

Il numero di frame MPEG Audio letti (0 per gli altri codec).

## Vedi anche

### File della Libreria

- `struct` [`MediaLibraryItem`](/CodecLab/it/medialibraryitem/)

  Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

- `struct` [`VideoSummary`](/CodecLab/it/videosummary/)

  Le caratteristiche del video originale che servono spesso: risoluzione, frame rate, bitrate e se è compresso o no.

- `enum` [`Bookmark`](/CodecLab/it/bookmark/)

  La creazione e la risoluzione dei bookmark: riferimenti a un file che macOS sa ritrovare anche se il file viene spostato o rinominato.

- `enum` [`MediaLibraryError`](/CodecLab/it/medialibraryerror/)

  Gli errori che riguardano i file della Libreria e degli esperimenti, con un messaggio comprensibile: per esempio un file originale spostato su un disco non collegato.

- `enum` [`FileIdentity`](/CodecLab/it/fileidentity/)

  Il confronto tra due file: dice se due posizioni indicano lo stesso file sul disco.

- `struct` [`FFprobeDocument`](/CodecLab/it/ffprobedocument/)

  Le informazioni su un file lette da FFprobe: le tracce che contiene e il contenitore.

- `struct` [`FFprobeStream`](/CodecLab/it/ffprobestream/)

  Una traccia del file (video, audio o altro), come la descrive FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/it/ffprobeformat/)

  Le informazioni sul contenitore del file (MP4, MOV, MKV…): formato, durata, dimensione e bitrate complessivo.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).
