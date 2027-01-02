---
title: "EncodingRateControlMode"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L135-L154"
---

Il modo in cui l'encoder decide quanti bit usare.

```swift
enum EncodingRateControlMode: String, Codable, CaseIterable, Identifiable
```

## Panoramica

- **Bitrate**: si chiede un bitrate medio; è l'unico modo disponibile con VideoToolbox e quello usato nelle serie, perché permette di confrontare encoder diversi allo stesso bitrate.
- **CRF**: si chiede una qualità costante e il bitrate dipende dal contenuto (solo x264 e x265).
- **QP**: si fissa la quantizzazione, senza adattamenti; utile per studiare il QP (solo x264 e x265).

## Casi

### <a id="bitrate" href="#bitrate">`bitrate`</a>

```swift
case bitrate
```

Un bitrate medio obiettivo (l'unica modalità di VideoToolbox).

### <a id="constantquality" href="#constantquality">`constantQuality`</a>

```swift
case constantQuality
```

Qualità percepita circa costante (CRF), solo via software.

### <a id="constantquantizer" href="#constantquantizer">`constantQuantizer`</a>

```swift
case constantQuantizer
```

Quantizzazione costante (QP), solo via software.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

L'identificativo, salvato nei file JSON.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

La descrizione mostrata all'utente.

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

- `enum` [`AudioEncodingMode`](/CodecLab/it/audioencodingmode/)

  Che cosa fare della traccia audio quando si codifica un video: copiarla così com'è, senza perdita e senza tempo aggiuntivo, oppure ricodificarla in AAC a un bitrate scelto.

- `struct` [`ClipRange`](/CodecLab/it/cliprange/)

  La parte del file da usare negli esperimenti: un inizio e una durata, in secondi.

- `enum` [`ComparisonSeries`](/CodecLab/it/comparisonseries/)

  Le otto codifiche di «Crea serie»: lo stesso codec via hardware e via software, agli stessi quattro bitrate.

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
