---
title: "MediaLibraryError"
description: "Gli errori sui file della Libreria e degli esperimenti, con un messaggio chiaro: per esempio un originale spostato su un disco non collegato."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L109-L124"
---

Gli errori che riguardano i file della Libreria e degli esperimenti, con un messaggio comprensibile: per esempio un file originale spostato su un disco non collegato.

```swift
enum MediaLibraryError: LocalizedError
```

## Casi

### <a id="filenotreachable(name:)" href="#filenotreachable(name:)">`fileNotReachable(name:)`</a>

```swift
case fileNotReachable(name: String)
```

Il file non si trova più: cancellato, spostato su un disco scollegato o non accessibile.

### <a id="itemnotfound" href="#itemnotfound">`itemNotFound`</a>

```swift
case itemNotFound
```

L'elemento è stato rimosso dalla Libreria.

## Proprietà

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
var errorDescription: String? { get }
```

Il messaggio mostrato all'utente.

## Vedi anche

### File della Libreria

- `struct` [`MediaLibraryItem`](/CodecLab/it/medialibraryitem/)

  Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

- `struct` [`VideoSummary`](/CodecLab/it/videosummary/)

  Le caratteristiche del video originale che servono spesso: risoluzione, frame rate, bitrate e se è compresso o no.

- `enum` [`Bookmark`](/CodecLab/it/bookmark/)

  La creazione e la risoluzione dei bookmark: riferimenti a un file che macOS sa ritrovare anche se il file viene spostato o rinominato.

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
