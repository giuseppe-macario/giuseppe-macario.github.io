---
title: "Bookmark"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L134-L169"
---

La creazione e la risoluzione dei bookmark: riferimenti a un file che macOS sa ritrovare anche se il file viene spostato o rinominato.

```swift
enum Bookmark
```

## Panoramica

CodecLab non copia i video, che possono essere molto grandi: ne ricorda la posizione con un bookmark. Quando macOS segnala un bookmark come obsoleto, viene rigenerato e salvato di nuovo. L'app non usa il sandbox, quindi bastano bookmark normali.

## Metodi di tipo

### <a id="create(for:)" href="#create(for:)">`create(for:)`</a>

```swift
static func create(for url: URL) throws -> Data
```

Crea il bookmark di un file.

#### Parametri

- `url`

  Il file.

#### Restituisce

I dati del bookmark, da salvare.

#### Errori

Un errore se il file non esiste o non è accessibile.

### <a id="resolve(_:filename:quietly:)" href="#resolve(_:filename:quietly:)">`resolve(_:fileName:quietly:)`</a>

```swift
static func resolve(
    _ data: inout Data,
    fileName: String,
    quietly: Bool = false
) throws -> URL
```

Risolve un bookmark e verifica che il file esista.

#### Parametri

- `data`

  Il bookmark. Se è obsoleto viene sostituito da uno nuovo, che il chiamante deve salvare.

- `fileName`

  Il nome del file, usato nel messaggio di errore.

- `quietly`

  Vero per i controlli di routine (per esempio al ritorno nell'app): non monta dischi di rete o esterni e non mostra finestre. Un file su un disco non montato risulta non raggiungibile finché l'utente non lo apre davvero.

#### Restituisce

La posizione attuale del file.

#### Errori

[`fileNotReachable(name:)`](/CodecLab/it/medialibraryerror/#filenotreachable%28name:%29) se il file non è raggiungibile.

## Vedi anche

### File della Libreria

- `struct` [`MediaLibraryItem`](/CodecLab/it/medialibraryitem/)

  Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

- `struct` [`VideoSummary`](/CodecLab/it/videosummary/)

  Le caratteristiche del video originale che servono spesso: risoluzione, frame rate, bitrate e se è compresso o no.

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
