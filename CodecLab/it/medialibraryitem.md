---
title: "MediaLibraryItem"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L16-L69"
---

Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

```swift
struct MediaLibraryItem: Identifiable, Codable
```

## Panoramica

Si aggiunge con «Aggiungi file…», con ⌘O o trascinandolo dal Finder. All'aggiunta CodecLab ne legge con FFprobe le caratteristiche principali (se ha video e audio, risoluzione, frame rate, durata), così le sezioni possono proporre solo i file adatti e limitare gli spezzoni alla durata del file senza riaprirlo ogni volta.

Il file non viene copiato: viene ritrovato tramite bookmark ([`Bookmark`](/CodecLab/it/bookmark/)), anche se nel frattempo è stato spostato o rinominato.

## Inizializzatori

### <a id="init(url:document:)" href="#init(url:document:)">`init(url:document:)`</a>

```swift
init(
    url: URL,
    document: FFprobeDocument
) throws
```

Crea l'elemento per un file appena importato.

#### Parametri

- `url`

  Il file da importare.

- `document`

  Le informazioni lette da FFprobe.

#### Errori

Un errore se non è possibile creare il bookmark del file.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

L'identificativo dell'elemento, a cui fanno riferimento gli esperimenti.

### <a id="name" href="#name">`name`</a>

```swift
let name: String
```

Il nome del file al momento dell'importazione.

### <a id="dateadded" href="#dateadded">`dateAdded`</a>

```swift
let dateAdded: Date
```

La data di importazione.

### <a id="bookmarkdata" href="#bookmarkdata">`bookmarkData`</a>

```swift
var bookmarkData: Data
```

Il bookmark del file.

### <a id="hasvideo" href="#hasvideo">`hasVideo`</a>

```swift
let hasVideo: Bool
```

Vero se il file ha una traccia video (le copertine dei file audio non contano).

Gli Esperimenti video propongono solo i file con video.

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
let hasAudio: Bool
```

Vero se il file ha almeno una traccia audio.

Gli Esperimenti audio propongono solo i file con audio.

### <a id="frametypescan" href="#frametypescan">`frameTypeScan`</a>

```swift
var frameTypeScan: SourceAnalysisResult?
```

L'ultima scansione dei fotogrammi I/P/B, se è stata eseguita.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement?
```

L'ultima misura della difficoltà di compressione, se è stata eseguita.

Manca nei file aggiunti prima che venisse registrata: si ottiene dalla Libreria.

### <a id="video" href="#video">`video`</a>

```swift
var video: VideoSummary?
```

Le caratteristiche della traccia video; `nil` per i file solo audio.

Se mancano, vengono completate riselezionando il file nella Libreria.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

La durata del file, in secondi: limita lo spezzone negli esperimenti.

Manca nei file aggiunti prima che venisse registrata: si completa riselezionando il file nella Libreria.

## Proprietà di tipo

### <a id="allowedcontenttypes" href="#allowedcontenttypes">`allowedContentTypes`</a>

```swift
static let allowedContentTypes: [UTType]
```

I tipi di file che si possono aggiungere alla Libreria: video e audio riconosciuti da macOS, più i formati usati nei test di codifica che macOS non conosce (Y4M, MKV, flussi grezzi…). Immagini, PDF, testo e simili non si possono scegliere né trascinare.

## Metodi di tipo

### <a id="issupportedfile(_:)" href="#issupportedfile(_:)">`isSupportedFile(_:)`</a>

```swift
static func isSupportedFile(_ url: URL) -> Bool
```

Vero se il file è di un tipo che si può aggiungere alla Libreria (dall'estensione).

#### Parametri

- `url`

  Il file.

## Vedi anche

### File della Libreria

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/it/streambitrateanalysis/)

  L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).
