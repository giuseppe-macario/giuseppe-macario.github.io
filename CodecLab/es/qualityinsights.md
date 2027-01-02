---
title: "QualityInsights"
description: "Los dos juicios del informe sobre la calidad: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityInsights.swift#L16-L129"
---

Los dos juicios del informe sobre la calidad, deliberadamente sencillos: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas.

```swift
enum QualityInsights
```

## Descripción general

La mejor codificación se elige con un único criterio, declarado en el informe: el bitrate objetivo más bajo con el que al menos una configuración alcanza un VMAF medio de 90 y, a ese bitrate, la configuración con el VMAF más alto. Las codificaciones con un bitrate demasiado alto, más de un 25 % por encima del valor objetivo, quedan excluidas de ambos juicios, porque no representan ese bitrate.

## Propiedades de tipo

### <a id="goodvmaf" href="#goodvmaf">`goodVMAF`</a>

```swift
static let goodVMAF = 90.0
```

El VMAF medio que el informe considera satisfactorio: es el umbral del criterio de la mejor codificación. Es un umbral práctico muy extendido, no un estándar.

### <a id="bestencodingcriterion" href="#bestencodingcriterion">`bestEncodingCriterion`</a>

```swift
static let bestEncodingCriterion = …
```

El criterio de la mejor codificación, escrito en el informe.

## Métodos de tipo

### <a id="usablepoints(_:)" href="#usablepoints(_:)">`usablePoints(_:)`</a>

```swift
static func usablePoints(_ points: [QualityCurvePoint]) -> [QualityCurvePoint]
```

Los puntos útiles de una curva: sin las codificaciones con un bitrate demasiado alto, en orden de bitrate.

Las codificaciones con un bitrate demasiado alto ([`isOffTarget`](/CodecLab/es/qualitycurvepoint/#isofftarget)) no representan el bitrate objetivo: no entran ni en la clasificación ni en la elección.

### <a id="ranking(of:)" href="#ranking(of:)">`ranking(of:)`</a>

```swift
static func ranking(of points: [QualityCurvePoint]) -> [RankedSeries]
```

Las configuraciones de la mejor a la peor por VMAF medio, calculado en los bitrates objetivo que todas han probado: así la comparación es en igualdad de condiciones.

Entran solo las curvas con bitrate objetivo. Las curvas CRF y QP no tienen un bitrate objetivo y no se pueden equiparar a las demás; y si las curvas a bitrate no tienen ni siquiera un bitrate objetivo en común, la clasificación no se hace: unas medias tomadas en bitrates distintos premiarían simplemente la curva codificada a bitrates más altos.

#### Parámetros

- `points`

  Los puntos del gráfico.

#### Devuelve

La clasificación; vacía si no hay puntos útiles o bitrates en común.

### <a id="hasnocommontargets(_:)" href="#hasnocommontargets(_:)">`hasNoCommonTargets(_:)`</a>

```swift
static func hasNoCommonTargets(_ points: [QualityCurvePoint]) -> Bool
```

Verdadero si el gráfico tiene varias curvas con bitrate objetivo pero ningún bitrate objetivo en común: el informe lo dice, en lugar de omitir la clasificación sin avisar.

### <a id="bestencoding(of:)" href="#bestencoding(of:)">`bestEncoding(of:)`</a>

```swift
static func bestEncoding(of points: [QualityCurvePoint]) -> (point: QualityCurvePoint, reachesGoodQuality: Bool)?
```

La mejor codificación entre las probadas (véase [`bestEncodingCriterion`](/CodecLab/es/qualityinsights/#bestencodingcriterion)).

Se mira primero el bitrate objetivo más bajo con el que alguna codificación llega al VMAF medio de [`goodVMAF`](/CodecLab/es/qualityinsights/#goodvmaf), y ahí se toma la codificación con el VMAF más alto. Las codificaciones sin bitrate objetivo (CRF, QP) se ordenan por bitrate medido. Si ninguna llega al umbral, vale la codificación con el VMAF más alto de todas.

#### Parámetros

- `points`

  Los puntos del gráfico.

#### Devuelve

La codificación y si alcanza el umbral; `nil` si no hay puntos útiles.

### <a id="shortseriesnames(_:)" href="#shortseriesnames(_:)">`shortSeriesNames(_:)`</a>

```swift
static func shortSeriesNames(_ settings: [EncodingSettings]) -> [CurveKey: String]
```

Un nombre breve para cada curva, para los encabezados de la tabla del informe: por ejemplo "H.264 hw" y "HEVC sw".

#### Parámetros

- `settings`

  Los ajustes de una codificación por curva.

#### Devuelve

El nombre breve de cada curva; vacío si dos curvas tuvieran el mismo nombre breve (por ejemplo, mismo códec y codificador con GOP distintos).

## Estructura <a id="rankedseries" href="#rankedseries">`RankedSeries`</a>

```swift
struct RankedSeries
```

Una configuración de la clasificación.

## Propiedades de RankedSeries

### <a id="rankedseries/series" href="#rankedseries/series">`series`</a>

```swift
let series: CurveKey
```

La curva.

### <a id="rankedseries/settings" href="#rankedseries/settings">`settings`</a>

```swift
let settings: EncodingSettings
```

Los ajustes de una de sus codificaciones (códec, perfil, codificador…).

### <a id="rankedseries/meanvmaf" href="#rankedseries/meanvmaf">`meanVMAF`</a>

```swift
let meanVMAF: Double
```

El VMAF medio en los bitrates considerados.

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/es/qualitycurvegroupbuilder/)

  La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

- `enum` [`QualityCurveMetric`](/CodecLab/es/qualitycurvemetric/)

  La métrica del eje vertical de la curva calidad/bitrate: VMAF medio, PSNR medio de la luminancia o SSIM medio.

- `enum` [`BDRate`](/CodecLab/es/bdrate/)

  El BD-rate (Bjøntegaard Delta rate): cuánto bitrate de más o de menos necesita una configuración respecto a otra para obtener la misma calidad.

- `enum` [`ReportBuilder`](/CodecLab/es/reportbuilder/)

  La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

- `struct` [`AnalysisReport`](/CodecLab/es/analysisreport/)

  El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.
