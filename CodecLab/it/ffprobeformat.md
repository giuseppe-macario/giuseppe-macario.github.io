---
title: "FFprobeFormat"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L52-L81"
---

Le informazioni sul contenitore del file (MP4, MOV, MKV…): formato, durata, dimensione e bitrate complessivo.

```swift
struct FFprobeFormat: Decodable, Sendable
```

## Panoramica

FFprobe restituisce i numeri come testo: le proprietà calcolate li convertono in valori pronti all'uso.

## Proprietà

### <a id="formatname" href="#formatname">`formatName`</a>

```swift
let formatName: String?
```

I nomi brevi del formato, per esempio "mov,mp4,m4a,3gp,3g2,mj2".

### <a id="longname" href="#longname">`longName`</a>

```swift
let longName: String?
```

Il nome descrittivo del formato.

### <a id="duration" href="#duration">`duration`</a>

```swift
let duration: String?
```

La durata, in secondi.

### <a id="size" href="#size">`size`</a>

```swift
let size: String?
```

La dimensione del file, in byte.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

Il bitrate complessivo, in bit al secondo.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

I metadati del contenitore (titolo, data, encoder…).

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double? { get }
```

La durata, in secondi.

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
var sizeBytes: Int64? { get }
```

La dimensione del file, in byte.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

Il bitrate complessivo, in bit al secondo.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/it/streambitrateanalysis/)

  L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).
