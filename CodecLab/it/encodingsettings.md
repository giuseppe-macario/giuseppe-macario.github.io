---
title: "EncodingSettings"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L191-L346"
---

Tutte le impostazioni di una codifica video: codec, profilo, encoder, controllo del bitrate, GOP, B-frame, audio ed eventuale spezzone.

```swift
struct EncodingSettings: Codable, Equatable
```

## Panoramica

È ciò che si sceglie in Esperimenti video. Da qui derivano gli argomenti passati a FFmpeg (vedi [`EncodingService`](/CodecLab/it/encodingservice/)) e il nome della curva su cui finisce la codifica nei grafici: due esperimenti che differiscono solo per il bitrate stanno sulla stessa curva.

## Proprietà

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec = .h264
```

Il codec video.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend = .hardware
```

Codifica hardware o software.

### <a id="profile" href="#profile">`profile`</a>

```swift
var profile: VideoProfile = .high
```

Il profilo; deve essere tra quelli di [`profiles`](/CodecLab/it/videocodec/#profiles).

### <a id="ratecontrolmode" href="#ratecontrolmode">`rateControlMode`</a>

```swift
var rateControlMode: EncodingRateControlMode = .bitrate
```

La modalità di controllo del rate scelta; via hardware vale sempre [`bitrate`](/CodecLab/it/encodingratecontrolmode/#bitrate).

### <a id="crfvalue" href="#crfvalue">`crfValue`</a>

```swift
var crfValue: Int = 23
```

Il valore CRF (0–51), per [`constantQuality`](/CodecLab/it/encodingratecontrolmode/#constantquality).

### <a id="quantizervalue" href="#quantizervalue">`quantizerValue`</a>

```swift
var quantizerValue: Int = 23
```

Il QP dei fotogrammi P (0–51), per [`constantQuantizer`](/CodecLab/it/encodingratecontrolmode/#constantquantizer).

### <a id="videobitratekbps" href="#videobitratekbps">`videoBitrateKbps`</a>

```swift
var videoBitrateKbps: Int = 1000
```

Il bitrate video obiettivo, in kb/s, per [`bitrate`](/CodecLab/it/encodingratecontrolmode/#bitrate).

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
var gopSize: Int = 60
```

La distanza massima tra due fotogrammi chiave, in fotogrammi.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
var bFrameCount: Int = 3
```

Il numero massimo di B-frame consecutivi; solo via software.

### <a id="audiomode" href="#audiomode">`audioMode`</a>

```swift
var audioMode: AudioEncodingMode = .passthrough
```

Che cosa fare della traccia audio.

### <a id="audiobitratekbps" href="#audiobitratekbps">`audioBitrateKbps`</a>

```swift
var audioBitrateKbps: Int = 128
```

Il bitrate audio, in kb/s, se l'audio viene ricodificato in AAC.

### <a id="clip" href="#clip">`clip`</a>

```swift
var clip: ClipRange? = nil
```

La parte del video da usare; `nil` per il video intero.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
var twoPass: Bool? = nil
```

Vero se la codifica è in due passate. CodecLab lo imposta da sé con [`withStandardPasses`](/CodecLab/it/encodingsettings/#withstandardpasses). Opzionale, così gli esperimenti salvati prima si leggono ancora (e restano in una passata, com'erano stati codificati). Vale solo se [`usesTwoPass`](/CodecLab/it/encodingsettings/#usestwopass).

### <a id="withstandardpasses" href="#withstandardpasses">`withStandardPasses`</a>

```swift
var withStandardPasses: EncodingSettings { get }
```

Le stesse impostazioni con il numero di passate stabilito da CodecLab: due passate per le codifiche software a bitrate, una per tutte le altre (VideoToolbox ne fa una sola, e CRF e QP non hanno un bitrate da rispettare).

### <a id="normalized" href="#normalized">`normalized`</a>

```swift
var normalized: EncodingSettings { get }
```

Le stesse impostazioni con i valori che non influiscono sulla codifica riportati a quelli predefiniti.

Due esperimenti che producono lo stesso file devono risultare uguali anche se il modulo conservava valori nascosti diversi: il CRF quando si codifica a bitrate, il bitrate quando si usa il CRF, i B-frame via hardware (VideoToolbox non li riceve) o il bitrate audio quando l'audio viene copiato. Il numero di passate resta quello salvato, perché un esperimento codificato in una passata è davvero diverso da uno in due; si azzera solo dove non vale (vedi [`usesTwoPass`](/CodecLab/it/encodingsettings/#usestwopass)).

### <a id="usestwopass" href="#usestwopass">`usesTwoPass`</a>

```swift
var usesTwoPass: Bool { get }
```

Vero se la codifica avviene in due passate: richiesta, via software e con controllo a bitrate.

La prima passata analizza tutto il video; la seconda distribuisce i bit sapendo già dove servono. Evita, tra l'altro, l'avvio a qualità molto bassa delle codifiche a bitrate ridotto.

### <a id="effectiveratecontrolmode" href="#effectiveratecontrolmode">`effectiveRateControlMode`</a>

```swift
var effectiveRateControlMode: EncodingRateControlMode { get }
```

La modalità di controllo del rate effettivamente usata.

VideoToolbox usa solo il controllo a bitrate: CRF e QP valgono per gli encoder software.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
var pixelFormat: String { get }
```

Il formato dei pixel del video codificato: sempre 4:2:0, a 10 bit solo per HEVC Main 10.

Fissarlo evita errori con sorgenti a 10 bit o 4:2:2/4:4:4 (per esempio H.264 High non accetta i 10 bit).

### <a id="analysispixelformat" href="#analysispixelformat">`analysisPixelFormat`</a>

```swift
var analysisPixelFormat: String { get }
```

Il formato in cui originale e codificato vengono confrontati da libvmaf, che richiede due ingressi con lo stesso formato.

### <a id="codecdescription" href="#codecdescription">`codecDescription`</a>

```swift
var codecDescription: String { get }
```

Codec, profilo e tipo di encoder, per esempio "H.264 · High · via software".

### <a id="ratecontroldescription" href="#ratecontroldescription">`rateControlDescription`</a>

```swift
var rateControlDescription: String { get }
```

Il controllo del rate, per esempio "Bitrate obiettivo: 1000 kb/s" o "Controllo rate: CRF 23".

### <a id="structuredescription" href="#structuredescription">`structureDescription`</a>

```swift
var structureDescription: String { get }
```

GOP e B-frame, per esempio "GOP 60 · B-frame 3" (i B-frame sono configurabili solo via software).

### <a id="curveseriesname" href="#curveseriesname">`curveSeriesName`</a>

```swift
var curveSeriesName: String { get }
```

Il nome della serie nei grafici: le prove con lo stesso nome stanno sulla stessa curva.

Comprende tutto tranne il valore di bitrate, CRF o QP, che è ciò che varia lungo la curva.

### <a id="curvekey" href="#curvekey">`curveKey`</a>

```swift
var curveKey: CurveKey { get }
```

La curva su cui finisce la codifica, come valore strutturato (vedi [`CurveKey`](/CodecLab/it/curvekey/)).

## Metodi

### <a id="isequivalent(to:)" href="#isequivalent(to:)">`isEquivalent(to:)`</a>

```swift
func isEquivalent(to other: EncodingSettings) -> Bool
```

Vero se le due impostazioni producono la stessa codifica (vedi [`normalized`](/CodecLab/it/encodingsettings/#normalized)).

## Metodi di tipo

### <a id="comparisonorder(_:_:)" href="#comparisonorder(_:_:)">`comparisonOrder(_:_:)`</a>

```swift
static func comparisonOrder(
    _ first: (settings: EncodingSettings, measuredKbps: Double?),
    _ second: (settings: EncodingSettings, measuredKbps: Double?)
) -> Bool
```

Vero se la prima codifica va elencata prima della seconda, nell'ordine che mette vicine le codifiche da confrontare: per bitrate, e a parità di bitrate H.264 prima di HEVC e hardware prima di software.

Il bitrate è l'obiettivo per le codifiche a bitrate (così la coppia hardware/software allo stesso obiettivo resta vicina anche se i bitrate misurati differiscono un po'), quello misurato per CRF e QP.

#### Parametri

- `first`

  Impostazioni e bitrate misurato (in kb/s) della prima codifica.

- `second`

  Impostazioni e bitrate misurato della seconda.

## Vedi anche

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingExperiment`](/CodecLab/it/encodingexperiment/)

  Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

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
