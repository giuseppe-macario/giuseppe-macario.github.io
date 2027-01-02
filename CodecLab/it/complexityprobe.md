---
title: "ComplexityProbe"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L17-L110"
---

La codifica di prova che misura quanto è difficile comprimere un video, per scegliere i bitrate di «Crea serie».

```swift
enum ComplexityProbe
```

## Panoramica

Il video viene codificato con x264 a qualità costante (CRF 23): in questa modalità l'encoder non insegue un bitrate ma una qualità, quindi il bitrate che ottiene dice quanti bit servono a quel contenuto. Un video quasi fermo ne richiede pochi, uno molto movimentato o pieno di dettagli molti. Così la scala della serie si adatta al video invece di essere fissa.

I video fino a 30 secondi si provano per intero; quelli più lunghi su tre campioni da 5 secondi, presi al centro di ciascun terzo, per non aspettare troppo.

## Proprietà di tipo

### <a id="crf" href="#crf">`crf`</a>

```swift
static let crf = 23
```

Il livello di qualità della prova: il CRF predefinito di x264.

### <a id="preset" href="#preset">`preset`</a>

```swift
static let preset = "veryfast"
```

Il preset di x264: veloce, perché la prova deve solo misurare, non produrre un file da guardare.

### <a id="sampleseconds" href="#sampleseconds">`sampleSeconds`</a>

```swift
static let sampleSeconds = 5.0
```

La durata di ogni campione, in secondi. Non meno di così: ogni campione comincia con un fotogramma I, che pesa più degli altri e su campioni brevi gonfierebbe la stima.

### <a id="wholevideolimitseconds" href="#wholevideolimitseconds">`wholeVideoLimitSeconds`</a>

```swift
static let wholeVideoLimitSeconds = 30.0
```

Fino a questa durata il video si codifica per intero: la prova costa poco.

## Metodi di tipo

### <a id="samples(start:duration:)" href="#samples(start:duration:)">`samples(start:duration:)`</a>

```swift
static func samples(
    start: Double,
    duration: Double
) -> [ClipRange]
```

Le parti del video da codificare.

Un video breve si codifica tutto. Uno lungo si divide in tre parti uguali, e di ciascuna si prendono i 5 secondi centrali (intorno a 1/6, 1/2 e 5/6 della durata): così inizio e fine, spesso con titoli, dissolvenze o nero, restano fuori, e la scelta è sempre la stessa per lo stesso file.

#### Parametri

- `start`

  L'inizio della parte del video usata dalla serie, in secondi (0, o l'inizio dello spezzone).

- `duration`

  La sua durata, in secondi.

#### Restituisce

I campioni, in ordine.

### <a id="arguments(sourceurl:sample:destinationurl:)" href="#arguments(sourceurl:sample:destinationurl:)">`arguments(sourceURL:sample:destinationURL:)`</a>

```swift
static func arguments(
    sourceURL: URL,
    sample: ClipRange,
    destinationURL: URL
) -> [String]
```

Gli argomenti di FFmpeg per codificare un campione.

Solo la traccia video, con x264 in preset veloce, scritta come flusso H.264 senza contenitore: la dimensione del file è quella dei soli dati video.

### <a id="referencebitratekbps(sourceurl:start:duration:processcontrol:)" href="#referencebitratekbps(sourceurl:start:duration:processcontrol:)">`referenceBitrateKbps(sourceURL:start:duration:processControl:)`</a>

```swift
static func referenceBitrateKbps(
    sourceURL: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl? = nil
) async throws -> Double
```

Il bitrate di riferimento del video: il bitrate medio della codifica di prova.

#### Parametri

- `sourceURL`

  Il file originale.

- `start`

  L'inizio della parte del video usata dalla serie, in secondi.

- `duration`

  La sua durata, in secondi.

- `processControl`

  Il controllo del lavoro, per pausa e annullamento; `nil` fuori dalla coda.

#### Restituisce

Il bitrate in kb/s.

#### Errori

Un errore di FFmpeg, o se la prova non produce dati.

## Vedi anche

### Analisi del video originale

- `struct` [`SourceAnalysisResult`](/CodecLab/it/sourceanalysisresult/)

  La scansione dei fotogrammi del file originale: quanti I, P e B contiene e la loro sequenza.

- `struct` [`ComplexityMeasurement`](/CodecLab/it/complexitymeasurement/)

  Il risultato della codifica di prova sull'intero file originale, mostrato nella Libreria.

- `struct` [`FileFingerprint`](/CodecLab/it/filefingerprint/)

  L'impronta di un file: dimensione e data di modifica.
