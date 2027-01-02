---
title: "ToolStatus"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ToolStatus.swift#L11-L75"
---

Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

```swift
@MainActor
@Observable
final class ToolStatus
```

## Panoramica

Si aggiorna con [`check(using:)`](/CodecLab/it/toolstatus/#check%28using:%29) all'apertura della finestra; la sezione Sistema lo mostra e le altre sezioni lo consultano per attivare o disattivare i pulsanti.

## Proprietà

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
private(set) var ffmpegVersion: String?
```

La versione di FFmpeg; `nil` se non è stato trovato.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
private(set) var ffprobeVersion: String?
```

La versione di FFprobe; `nil` se non è stato trovato.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
private(set) var isH264HardwareEncoderAvailable: Bool?
```

Vero se VideoToolbox codifica in H.264; `nil` prima della verifica.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
private(set) var isHEVCHardwareEncoderAvailable: Bool?
```

Vero se VideoToolbox codifica in HEVC; `nil` prima della verifica.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
private(set) var isLibVMAFAvailable: Bool?
```

Vero se FFmpeg include libvmaf; `nil` prima della verifica.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
private(set) var isAppleAACAvailable: Bool?
```

Vero se FFmpeg include l'encoder AAC di AudioToolbox; `nil` prima della verifica.

### <a id="details" href="#details">`details`</a>

```swift
private(set) var details: [String: String] = [:]
```

Le informazioni sotto le voci di Sistema ("h264", "hevc", "libvmaf", "aac_at"): encoder secondo FFmpeg, versione di libvmaf e modelli usati.

### <a id="ischecking" href="#ischecking">`isChecking`</a>

```swift
private(set) var isChecking = false
```

Vero durante la verifica degli strumenti.

### <a id="haschecked" href="#haschecked">`hasChecked`</a>

```swift
private(set) var hasChecked = false
```

Vero dopo la prima verifica degli strumenti, riuscita o no.

### <a id="aretoolsavailable" href="#aretoolsavailable">`areToolsAvailable`</a>

```swift
var areToolsAvailable: Bool { get }
```

Vero se FFmpeg e FFprobe sono stati trovati: senza, non si può importare né codificare.

## Metodi

### <a id="check(using:)" href="#check(using:)">`check(using:)`</a>

```swift
func check(using services: any MediaServices) async throws
```

Verifica FFmpeg, FFprobe e i loro componenti.

#### Parametri

- `services`

  I servizi che eseguono la verifica.

#### Errori

L'errore della verifica, se FFmpeg o FFprobe mancano; lo stato viene comunque aggiornato.

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).
