---
title: "ComparisonSeries"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L445-L545"
---

Le otto codifiche di «Crea serie»: lo stesso codec via hardware e via software, agli stessi quattro bitrate.

```swift
enum ComparisonSeries
```

## Panoramica

È il modo più rapido per confrontare i due encoder: quattro punti per encoder bastano per tracciare due curve qualità/bitrate e calcolare il BD-rate. I bitrate non sono fissi ma si adattano al video: una codifica di prova (vedi [`ComplexityProbe`](/CodecLab/it/complexityprobe/)) misura quanto è difficile comprimerlo, e la serie usa la metà, lo stesso, il doppio e il quadruplo di quel valore, senza superare il bitrate dell'originale.

## Proprietà di tipo

### <a id="referencemultipliers" href="#referencemultipliers">`referenceMultipliers`</a>

```swift
static let referenceMultipliers = [0.5, 1, 2, 4]
```

I quattro punti rispetto al bitrate di riferimento della codifica di prova (vedi [`ComplexityProbe`](/CodecLab/it/complexityprobe/)): metà, uguale, il doppio e il quadruplo.

La prova misura quanto è difficile comprimere il video, ma a CRF 23 la qualità, misurata con il VMAF, è ancora media (con un CIF ingrandito a 1080p, circa 70): servono due raddoppi in più per arrivare dove la curva si appiattisce, che è la cosa più utile da vedere. Così la scala va da una qualità scarsa a una alta, che il video sia quasi fermo o molto movimentato.

## Metodi di tipo

### <a id="bitrateskbps(referencekbps:sourcebitratekbps:)" href="#bitrateskbps(referencekbps:sourcebitratekbps:)">`bitratesKbps(referenceKbps:sourceBitrateKbps:)`</a>

```swift
static func bitratesKbps(
    referenceKbps: Double,
    sourceBitrateKbps: Double?
) -> [Int]
```

I quattro bitrate della serie, ricavati dal bitrate di riferimento della codifica di prova.

Se il più alto supera il bitrate dell'originale, la scala viene abbassata in proporzione: oltre quel valore non c'è qualità da recuperare. I valori sono arrotondati a due cifre significative, con un minimo di 10 kb/s, e ognuno è almeno 1,8 volte il precedente.

Il bitrate dell'originale è un limite che non si supera mai: se il minimo di 10 kb/s e la distanza tra i punti spingerebbero la scala più in alto, la scala viene ricostruita dall'alto (il bitrate dell'originale, poi ogni punto al massimo 1/1,8 del successivo), anche a costo di scendere sotto i 10 kb/s. Con originali leggerissimi alcuni punti possono coincidere: vengono uniti, e la serie ha meno di quattro bitrate.

#### Parametri

- `referenceKbps`

  Il bitrate della codifica di prova, in kb/s.

- `sourceBitrateKbps`

  Il bitrate video dell'originale, in kb/s, se noto e se l'originale è compresso.

#### Restituisce

Fino a quattro bitrate crescenti e distinti, in kb/s.

### <a id="settings(from:bitrateskbps:)" href="#settings(from:bitrateskbps:)">`settings(from:bitratesKbps:)`</a>

```swift
static func settings(
    from base: EncodingSettings,
    bitratesKbps: [Int]
) -> [EncodingSettings]
```

Le otto impostazioni della serie.

Codec e profilo sono quelli di partenza; il controllo è a bitrate, l'unico che funziona anche via hardware, e via software in due passate.

#### Parametri

- `base`

  Le impostazioni di partenza (codec, profilo, GOP, B-frame, audio, spezzone…).

- `bitratesKbps`

  I bitrate della serie, in kb/s.

#### Restituisce

Prima le codifiche via hardware, poi quelle via software, nell'ordine dei bitrate.

## Vedi anche

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingExperiment`](/CodecLab/it/encodingexperiment/)

  Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

- `struct` [`EncodingSettings`](/CodecLab/it/encodingsettings/)

  Tutte le impostazioni di una codifica video: codec, profilo, encoder, controllo del bitrate, GOP, B-frame, audio ed eventuale spezzone.

- `enum` [`VideoCodec`](/CodecLab/it/videocodec/)

  I codec video che CodecLab sa usare: H.264 (detto anche AVC), il più diffuso, e H.265 (HEVC), più recente ed efficiente.

- `enum` [`VideoProfile`](/CodecLab/it/videoprofile/)

  Il profilo di codifica: l'insieme di strumenti di compressione che l'encoder può usare.

- `enum` [`EncodingBackend`](/CodecLab/it/encodingbackend/)

  Dove avviene la codifica: sul blocco video del chip Apple (hardware, tramite VideoToolbox) o sulla CPU (software, con x264 e x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/it/encodingratecontrolmode/)

  Il modo in cui l'encoder decide quanti bit usare.

- `enum` [`AudioEncodingMode`](/CodecLab/it/audioencodingmode/)

  Che cosa fare della traccia audio quando si codifica un video: copiarla così com'è, senza perdita e senza tempo aggiuntivo, oppure ricodificarla in AAC a un bitrate scelto.

- `struct` [`ClipRange`](/CodecLab/it/cliprange/)

  La parte del file da usare negli esperimenti: un inizio e una durata, in secondi.

- `struct` [`CurveKey`](/CodecLab/it/curvekey/)

  L'identità di una curva qualità/bitrate: tutto ciò che distingue una configurazione, tranne il valore di bitrate, CRF o QP che varia lungo la curva.

- `enum` [`ExperimentStatus`](/CodecLab/it/experimentstatus/)

  Lo stato di un esperimento video o audio: pronto, completato o fallito.

- `struct` [`EncodingOutputInfo`](/CodecLab/it/encodingoutputinfo/)

  Le misure del video prodotto da una codifica riuscita: dimensione del file, durata, bitrate effettivo e tempo impiegato.

- `struct` [`AudioExperiment`](/CodecLab/it/audioexperiment/)

  Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.
