---
title: "VideoCodec"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L11-L48"
---

I codec video che CodecLab sa usare: H.264 (detto anche AVC), il più diffuso, e H.265 (HEVC), più recente ed efficiente.

```swift
enum VideoCodec: String, Codable, CaseIterable, Identifiable
```

## Panoramica

Ogni codec si può usare via hardware (VideoToolbox) o via software (x264 per H.264, x265 per HEVC): il nome dell'encoder per FFmpeg dipende da entrambe le scelte.

## Casi

### <a id="h264" href="#h264">`h264`</a>

```swift
case h264
```

H.264 / AVC.

### <a id="hevc" href="#hevc">`hevc`</a>

```swift
case hevc
```

H.265 / HEVC.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

L'identificativo del codec, salvato nei file JSON.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

Il nome del codec mostrato all'utente.

### <a id="profiles" href="#profiles">`profiles`</a>

```swift
var profiles: [VideoProfile] { get }
```

I profili disponibili per il codec, nell'ordine in cui vengono proposti.

## Metodi

### <a id="encodername(using:)" href="#encodername(using:)">`encoderName(using:)`</a>

```swift
func encoderName(using backend: EncodingBackend) -> String
```

Il nome dell'encoder di FFmpeg per questo codec.

#### Parametri

- `backend`

  Codifica hardware (VideoToolbox) o software (x264, x265).

#### Restituisce

Il valore dell'opzione `-c:v`, per esempio `libx264` o `hevc_videotoolbox`.

## Vedi anche

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingExperiment`](/CodecLab/it/encodingexperiment/)

  Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

- `struct` [`EncodingSettings`](/CodecLab/it/encodingsettings/)

  Tutte le impostazioni di una codifica video: codec, profilo, encoder, controllo del bitrate, GOP, B-frame, audio ed eventuale spezzone.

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
