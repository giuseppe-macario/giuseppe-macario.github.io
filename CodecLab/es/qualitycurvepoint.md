---
title: "QualityCurvePoint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L71-L111"
---

Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

```swift
struct QualityCurvePoint: Identifiable
```

## Descripción general

El punto recuerda también el bitrate objetivo: si el codificador lo ha superado en más de un 25 %, la codificación tiene un bitrate demasiado alto, se dibuja como un círculo vacío y no entra ni en el BD-rate ni en el informe.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

El identificador del análisis del que procede el punto.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

El bitrate de vídeo efectivo, en kb/s.

### <a id="value" href="#value">`value`</a>

```swift
let value: Double
```

El valor de la métrica.

### <a id="settings" href="#settings">`settings`</a>

```swift
let settings: EncodingSettings
```

Los ajustes de la codificación: de aquí salen la curva del punto y las curvas que hay que comparar en el BD-rate.

### <a id="series" href="#series">`series`</a>

```swift
var series: CurveKey { get }
```

La curva a la que pertenece el punto.

### <a id="seriesname" href="#seriesname">`seriesName`</a>

```swift
var seriesName: String { get }
```

El nombre de la curva, mostrado en los gráficos ([`curveSeriesName`](/CodecLab/es/encodingsettings/#curveseriesname)).

### <a id="target" href="#target">`target`</a>

```swift
var target: String { get }
```

El objetivo de la codificación, por ejemplo «Bitrate obiettivo: 950 kb/s» (Bitrate objetivo) o «Controllo rate: CRF 23» (Control de tasa).

### <a id="targetkbps" href="#targetkbps">`targetKbps`</a>

```swift
var targetKbps: Double? { get }
```

El bitrate objetivo, en kb/s; `nil` para CRF y QP, que no tienen.

### <a id="isofftarget" href="#isofftarget">`isOffTarget`</a>

```swift
var isOffTarget: Bool { get }
```

Verdadero si el bitrate medido supera el objetivo en más de un 25 %.

Sucede sobre todo con VideoToolbox, que no baja de cierto umbral (distinto para cada vídeo): puntos con objetivos distintos acaban casi en el mismo bitrate. El punto se mantiene en el gráfico, porque es una medida real, pero no entra en el BD-rate.

### <a id="targetdeviationpercent" href="#targetdeviationpercent">`targetDeviationPercent`</a>

```swift
var targetDeviationPercent: Double? { get }
```

La desviación respecto al objetivo en porcentaje, por ejemplo +505; `nil` sin objetivo.

## Propiedades de tipo

### <a id="offtargettolerance" href="#offtargettolerance">`offTargetTolerance`</a>

```swift
static let offTargetTolerance = 1.25
```

En cuánto puede superar el bitrate medido al objetivo antes de ser «demasiado alto»: un 25 %.

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/es/qualitycurvegroupbuilder/)

  La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

- `enum` [`QualityCurveMetric`](/CodecLab/es/qualitycurvemetric/)

  La métrica del eje vertical de la curva calidad/bitrate: VMAF medio, PSNR medio de la luminancia o SSIM medio.

- `enum` [`BDRate`](/CodecLab/es/bdrate/)

  El BD-rate (Bjøntegaard Delta rate): cuánto bitrate de más o de menos necesita una configuración respecto a otra para obtener la misma calidad.

- `enum` [`QualityInsights`](/CodecLab/es/qualityinsights/)

  Los dos juicios del informe sobre la calidad, deliberadamente sencillos: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas.

- `enum` [`ReportBuilder`](/CodecLab/es/reportbuilder/)

  La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

- `struct` [`AnalysisReport`](/CodecLab/es/analysisreport/)

  El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.
