---
title: "VideoSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L76-L105"
---

Le caratteristiche del video originale che servono spesso: risoluzione, frame rate, bitrate e se è compresso o no.

```swift
struct VideoSummary: Codable, Equatable
```

## Panoramica

Sono lette una volta, all'aggiunta del file alla Libreria, e servono per esempio a proporre il GOP consigliato o a dire nella relazione se l'originale è già compresso.

## Inizializzatori

### <a id="init(document:)" href="#init(document:)">`init(document:)`</a>

```swift
init?(document: FFprobeDocument)
```

Ricava le caratteristiche dalla traccia video del documento.

#### Parametri

- `document`

  Le informazioni lette da FFprobe.

#### Restituisce

`nil` se il file non ha video o non se ne conoscono risoluzione e frame rate.

## Proprietà

### <a id="width" href="#width">`width`</a>

```swift
let width: Int
```

La larghezza, in pixel.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int
```

L'altezza, in pixel.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double
```

Il frame rate.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitrateBitsPerSecond`</a>

```swift
let bitrateBitsPerSecond: Int64?
```

Il bitrate della traccia video (o, se non è noto, dell'intero file), in bit al secondo.

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
let isUncompressed: Bool
```

Vero se il video non è compresso, come nei file .y4m.

## Vedi anche

### File della Libreria

- `struct` [`MediaLibraryItem`](/CodecLab/it/medialibraryitem/)

  Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/it/streambitrateanalysis/)

  L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).
