---
title: "FFprobeDocument"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L11-L47"
---

Le informazioni su un file lette da FFprobe: le tracce che contiene e il contenitore.

```swift
struct FFprobeDocument: Decodable, Sendable
```

## Panoramica

È ciò che CodecLab sa di un file appena aggiunto alla Libreria: se ha video e audio, con quali codec, risoluzione, frame rate, durata e bitrate. Serve anche a decidere se il file si può usare: le immagini e i file non multimediali vengono rifiutati (vedi [`isUsableMedia`](/CodecLab/it/ffprobedocument/#isusablemedia)).

## Inizializzatori

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Proprietà

### <a id="streams" href="#streams">`streams`</a>

```swift
let streams: [FFprobeStream]
```

Le tracce del file, nell'ordine del contenitore.

### <a id="format" href="#format">`format`</a>

```swift
let format: FFprobeFormat?
```

Le informazioni sul contenitore.

### <a id="videostream" href="#videostream">`videoStream`</a>

```swift
var videoStream: FFprobeStream? { get }
```

La prima traccia video vera, quella usata da codifica e analisi (le copertine non contano).

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
var hasAudio: Bool { get }
```

Vero se il file contiene almeno una traccia audio.

### <a id="isusablemedia" href="#isusablemedia">`isUsableMedia`</a>

```swift
var isUsableMedia: Bool { get }
```

Vero se il file è un video o un audio che CodecLab può usare.

FFprobe legge anche le immagini (PNG, JPEG… come video di un fotogramma) e perfino i file di testo o sconosciuti (con il formato "tty"): questi non vanno nella Libreria.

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
