---
title: "FileIdentity"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L179-L192"
---

Il confronto tra due file: dice se due posizioni indicano lo stesso file sul disco.

```swift
enum FileIdentity
```

## Panoramica

Serve a impedire che una codifica scriva sopra un file originale o sopra il file di un altro esperimento. Se entrambi i file esistono si confrontano gli identificativi del file system (così contano anche i collegamenti e le maiuscole sui dischi che non le distinguono); altrimenti si confrontano i percorsi, senza distinguere maiuscole e minuscole, per prudenza.

## Metodi di tipo

### <a id="issamefile(_:_:)" href="#issamefile(_:_:)">`isSameFile(_:_:)`</a>

```swift
static func isSameFile(
    _ first: URL,
    _ second: URL
) -> Bool
```

Vero se le due posizioni indicano lo stesso file.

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
