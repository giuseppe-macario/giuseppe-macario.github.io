---
title: "FFprobeStream"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L88-L239"
---

Una traccia del file (video, audio o altro), come la descrive FFprobe.

```swift
struct FFprobeStream: Decodable, Sendable
```

## Panoramica

Molti campi esistono solo per un tipo di traccia: per esempio la risoluzione per il video, la frequenza di campionamento per l'audio. La Libreria li mostra nel dettaglio del file, e la relazione ne ricava la descrizione dell'originale.

## Proprietà

### <a id="index" href="#index">`index`</a>

```swift
let index: Int?
```

La posizione della traccia nel contenitore.

### <a id="codecname" href="#codecname">`codecName`</a>

```swift
let codecName: String?
```

Il nome breve del codec, per esempio "h264", "aac" o "rawvideo".

### <a id="codeclongname" href="#codeclongname">`codecLongName`</a>

```swift
let codecLongName: String?
```

Il nome descrittivo del codec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: String?
```

Il profilo del codec, per esempio "High" o "Main 10".

### <a id="codectype" href="#codectype">`codecType`</a>

```swift
let codecType: String?
```

Il tipo di traccia: "video", "audio", "subtitle", "data"…

### <a id="width" href="#width">`width`</a>

```swift
let width: Int?
```

La larghezza del video, in pixel.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int?
```

L'altezza del video, in pixel.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
let pixelFormat: String?
```

Il formato dei pixel, per esempio "yuv420p" o "yuv420p10le".

### <a id="framerateaverage" href="#framerateaverage">`frameRateAverage`</a>

```swift
let frameRateAverage: String?
```

Il frame rate medio, come frazione (per esempio "30000/1001").

### <a id="frameratereal" href="#frameratereal">`frameRateReal`</a>

```swift
let frameRateReal: String?
```

Il frame rate di base, come frazione: usato se quello medio non è noto.

### <a id="sampleformat" href="#sampleformat">`sampleFormat`</a>

```swift
let sampleFormat: String?
```

Il formato dei campioni audio, per esempio "fltp".

### <a id="samplerate" href="#samplerate">`sampleRate`</a>

```swift
let sampleRate: String?
```

La frequenza di campionamento, in Hz.

### <a id="channels" href="#channels">`channels`</a>

```swift
let channels: Int?
```

Il numero di canali audio.

### <a id="channellayout" href="#channellayout">`channelLayout`</a>

```swift
let channelLayout: String?
```

La disposizione dei canali, per esempio "stereo".

### <a id="bitsperrawsample" href="#bitsperrawsample">`bitsPerRawSample`</a>

```swift
let bitsPerRawSample: String?
```

La profondità in bit dei campioni, se dichiarata.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

Il bitrate della traccia, in bit al secondo.

### <a id="framecount" href="#framecount">`frameCount`</a>

```swift
let frameCount: String?
```

Il numero di fotogrammi dichiarato dal contenitore.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

I metadati della traccia (lingua, nome dell'encoder…).

### <a id="disposition" href="#disposition">`disposition`</a>

```swift
let disposition: [String: Int]?
```

Le proprietà della traccia, per esempio "attached_pic" per le copertine.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

Il bitrate della traccia, in bit al secondo.

### <a id="isattachedpicture" href="#isattachedpicture">`isAttachedPicture`</a>

```swift
var isAttachedPicture: Bool { get }
```

La copertina di un file audio (MP3, M4A…) compare come traccia video di un solo fotogramma.

### <a id="isuncompressedvideo" href="#isuncompressedvideo">`isUncompressedVideo`</a>

```swift
var isUncompressedVideo: Bool { get }
```

Video non compresso (per esempio i file .y4m): ogni fotogramma è salvato per intero, tutti hanno la stessa dimensione e sono indipendenti (di tipo I).

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
var isUncompressed: Bool { get }
```

Traccia non compressa (video come sopra, oppure audio PCM): il bitrate è costante per definizione.

### <a id="sampleratehz" href="#sampleratehz">`sampleRateHz`</a>

```swift
var sampleRateHz: Int? { get }
```

La frequenza di campionamento, in Hz.

### <a id="pixelformatbitdepth" href="#pixelformatbitdepth">`pixelFormatBitDepth`</a>

```swift
var pixelFormatBitDepth: Int? { get }
```

La profondità in bit del video, dal campo esplicito o, in sua assenza, dal formato dei pixel.

Restituisce `nil` per i formati che non sa riconoscere.

### <a id="framerate" href="#framerate">`frameRate`</a>

```swift
var frameRate: Double? { get }
```

Il frame rate: quello medio o, se non è noto, quello di base.

### <a id="codecdisplayname" href="#codecdisplayname">`codecDisplayName`</a>

```swift
var codecDisplayName: String { get }
```

Il nome del codec mostrato all'utente, con le maiuscole corrette: FFprobe lo scrive in minuscolo ("h264", "vp9"), qui diventa "H.264 / AVC", "VP9". Usato nella Libreria e nella relazione.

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

- `struct` [`FFprobeFormat`](/CodecLab/it/ffprobeformat/)

  Le informazioni sul contenitore del file (MP4, MOV, MKV…): formato, durata, dimensione e bitrate complessivo.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/it/streambitrateanalysis/)

  L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).
