---
title: "ExperimentSearchFilter"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L20-L129"
---

El filtro de Buscar codificaciones: las condiciones que debe cumplir una codificación para aparecer entre los resultados.

```swift
struct ExperimentSearchFilter: Equatable
```

## Descripción general

Cada campo es opcional: vídeo, códec, codificador, intervalo de bitrate, VMAF medio y VMAF mínimo. Los campos establecidos aparecen como etiquetas encima de los resultados, y la ✕ de una etiqueta quita esa condición. La comparación con las codificaciones la hace siempre el código, con los valores medidos.

## Propiedades

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
var sourceName: String?
```

Una parte del nombre del vídeo original.

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec?
```

El códec.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend?
```

El tipo de codificador.

### <a id="minimumbitratekbps" href="#minimumbitratekbps">`minimumBitrateKbps`</a>

```swift
var minimumBitrateKbps: Double?
```

El bitrate mínimo, en kb/s: el objetivo para las codificaciones a bitrate, el medido para CRF y QP.

### <a id="maximumbitratekbps" href="#maximumbitratekbps">`maximumBitrateKbps`</a>

```swift
var maximumBitrateKbps: Double?
```

El bitrate máximo, en kb/s.

### <a id="minimummeanvmaf" href="#minimummeanvmaf">`minimumMeanVMAF`</a>

```swift
var minimumMeanVMAF: Double?
```

El VMAF medio mínimo.

### <a id="maximummeanvmaf" href="#maximummeanvmaf">`maximumMeanVMAF`</a>

```swift
var maximumMeanVMAF: Double?
```

El VMAF medio máximo.

### <a id="minimumlowestvmaf" href="#minimumlowestvmaf">`minimumLowestVMAF`</a>

```swift
var minimumLowestVMAF: Double?
```

El VMAF mínimo (peor fotograma) más bajo admitido.

### <a id="maximumlowestvmaf" href="#maximumlowestvmaf">`maximumLowestVMAF`</a>

```swift
var maximumLowestVMAF: Double?
```

El VMAF mínimo (peor fotograma) más alto admitido.

### <a id="isempty" href="#isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

Verdadero si ningún campo filtra.

### <a id="needsanalysis" href="#needsanalysis">`needsAnalysis`</a>

```swift
var needsAnalysis: Bool { get }
```

Verdadero si el filtro se refiere a los valores medidos: en ese caso hacen falta experimentos analizados.

### <a id="labels" href="#labels">`labels`</a>

```swift
var labels: [Tag] { get }
```

Las etiquetas mostradas encima de los resultados, en el orden de los campos.

## Métodos

### <a id="remove(_:)" href="#remove(_:)">`remove(_:)`</a>

```swift
mutating func remove(_ field: Field)
```

Quita un campo del filtro (la ✕ de una etiqueta).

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

Verdadero si un experimento cumple el filtro.

#### Parámetros

- `settings`

  Los ajustes de codificación.

- `sourceName`

  El nombre del vídeo original.

- `measuredKbps`

  El bitrate de vídeo medido, en kb/s; `nil` si aún no se ha codificado.

- `meanVMAF`

  El VMAF medio del último análisis; `nil` si no se ha analizado.

- `lowestVMAF`

  El VMAF del peor fotograma.

## Enumeración <a id="field" href="#field">`Field`</a>

```swift
enum Field: CaseIterable, Hashable
```

Los campos del filtro, uno por etiqueta.

## Casos de Field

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

## Estructura <a id="tag" href="#tag">`Tag`</a>

```swift
struct Tag: Hashable
```

Una etiqueta: el campo y el texto mostrado.

## Propiedades de Tag

### <a id="tag/field" href="#tag/field">`field`</a>

```swift
let field: Field
```

### <a id="tag/text" href="#tag/text">`text`</a>

```swift
let text: String
```

## Véase también

### Búsqueda

- `enum` [`ExperimentSearch`](/CodecLab/es/experimentsearch/)

  La búsqueda con palabras de Buscar codificaciones: transforma una frase como «HEVC via hardware su Sintel con VMAF sopra 90» (HEVC por hardware en Sintel con VMAF superior a 90) en un filtro ([`ExperimentSearchFilter`](/CodecLab/es/experimentsearchfilter/)).
