---
title: "ExperimentSearchFilter"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L20-L129"
---

Il filtro di Cerca codifiche: le condizioni che una codifica deve soddisfare per comparire tra i risultati.

```swift
struct ExperimentSearchFilter: Equatable
```

## Panoramica

Ogni campo è facoltativo: video, codec, encoder, intervallo di bitrate, VMAF medio e VMAF minimo. I campi impostati compaiono come etichette sopra i risultati, e la ✕ di un'etichetta toglie quella condizione. Il confronto con le codifiche lo fa sempre il codice, con i valori misurati.

## Proprietà

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
var sourceName: String?
```

Una parte del nome del video originale.

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec?
```

Il codec.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend?
```

Il tipo di encoder.

### <a id="minimumbitratekbps" href="#minimumbitratekbps">`minimumBitrateKbps`</a>

```swift
var minimumBitrateKbps: Double?
```

Il bitrate minimo, in kb/s: l'obiettivo per le codifiche a bitrate, il misurato per CRF e QP.

### <a id="maximumbitratekbps" href="#maximumbitratekbps">`maximumBitrateKbps`</a>

```swift
var maximumBitrateKbps: Double?
```

Il bitrate massimo, in kb/s.

### <a id="minimummeanvmaf" href="#minimummeanvmaf">`minimumMeanVMAF`</a>

```swift
var minimumMeanVMAF: Double?
```

Il VMAF medio minimo.

### <a id="maximummeanvmaf" href="#maximummeanvmaf">`maximumMeanVMAF`</a>

```swift
var maximumMeanVMAF: Double?
```

Il VMAF medio massimo.

### <a id="minimumlowestvmaf" href="#minimumlowestvmaf">`minimumLowestVMAF`</a>

```swift
var minimumLowestVMAF: Double?
```

Il VMAF minimo (fotogramma peggiore) più basso ammesso.

### <a id="maximumlowestvmaf" href="#maximumlowestvmaf">`maximumLowestVMAF`</a>

```swift
var maximumLowestVMAF: Double?
```

Il VMAF minimo (fotogramma peggiore) più alto ammesso.

### <a id="isempty" href="#isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

Vero se nessun campo filtra.

### <a id="needsanalysis" href="#needsanalysis">`needsAnalysis`</a>

```swift
var needsAnalysis: Bool { get }
```

Vero se il filtro riguarda i valori misurati: allora servono esperimenti analizzati.

### <a id="labels" href="#labels">`labels`</a>

```swift
var labels: [Tag] { get }
```

Le etichette mostrate sopra i risultati, nell'ordine dei campi.

## Metodi

### <a id="remove(_:)" href="#remove(_:)">`remove(_:)`</a>

```swift
mutating func remove(_ field: Field)
```

Toglie un campo dal filtro (la ✕ di un'etichetta).

### <a id="matches(settings:sourcename:measuredkbps:meanvmaf:lowestvmaf:)" href="#matches(settings:sourcename:measuredkbps:meanvmaf:lowestvmaf:)">`matches(settings:sourceName:measuredKbps:meanVMAF:lowestVMAF:)`</a>

```swift
func matches(
    settings: EncodingSettings,
    sourceName: String,
    measuredKbps: Double?,
    meanVMAF: Double?,
    lowestVMAF: Double?
) -> Bool
```

Vero se un esperimento soddisfa il filtro.

#### Parametri

- `settings`

  Le impostazioni di codifica.

- `sourceName`

  Il nome del video originale.

- `measuredKbps`

  Il bitrate video misurato, in kb/s; `nil` se non ancora codificato.

- `meanVMAF`

  Il VMAF medio dell'ultima analisi; `nil` se non analizzato.

- `lowestVMAF`

  Il VMAF del fotogramma peggiore.

## Enumerazione <a id="field" href="#field">`Field`</a>

```swift
enum Field: CaseIterable, Hashable
```

I campi del filtro, uno per etichetta.

## Casi di Field

### <a id="field/source" href="#field/source">`source`</a>

```swift
case source
```

### <a id="field/codec" href="#field/codec">`codec`</a>

```swift
case codec
```

### <a id="field/backend" href="#field/backend">`backend`</a>

```swift
case backend
```

### <a id="field/minimumbitrate" href="#field/minimumbitrate">`minimumBitrate`</a>

```swift
case minimumBitrate
```

### <a id="field/maximumbitrate" href="#field/maximumbitrate">`maximumBitrate`</a>

```swift
case maximumBitrate
```

### <a id="field/minimummeanvmaf" href="#field/minimummeanvmaf">`minimumMeanVMAF`</a>

```swift
case minimumMeanVMAF
```

### <a id="field/maximummeanvmaf" href="#field/maximummeanvmaf">`maximumMeanVMAF`</a>

```swift
case maximumMeanVMAF
```

### <a id="field/minimumlowestvmaf" href="#field/minimumlowestvmaf">`minimumLowestVMAF`</a>

```swift
case minimumLowestVMAF
```

### <a id="field/maximumlowestvmaf" href="#field/maximumlowestvmaf">`maximumLowestVMAF`</a>

```swift
case maximumLowestVMAF
```

## Struttura <a id="tag" href="#tag">`Tag`</a>

```swift
struct Tag: Hashable
```

Un'etichetta: il campo e il testo mostrato.

## Proprietà di Tag

### <a id="tag/field" href="#tag/field">`field`</a>

```swift
let field: Field
```

### <a id="tag/text" href="#tag/text">`text`</a>

```swift
let text: String
```

## Vedi anche

### Ricerca

- `enum` [`ExperimentSearch`](/CodecLab/it/experimentsearch/)

  La ricerca a parole di Cerca codifiche: trasforma una frase come «HEVC via hardware su Sintel con VMAF sopra 90» in un filtro ([`ExperimentSearchFilter`](/CodecLab/it/experimentsearchfilter/)).
