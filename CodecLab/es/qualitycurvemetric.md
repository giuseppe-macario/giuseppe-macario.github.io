---
title: "QualityCurveMetric"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L12-L64"
---

La métrica del eje vertical de la curva calidad/bitrate: VMAF medio, PSNR medio de la luminancia o SSIM medio.

```swift
enum QualityCurveMetric: String, CaseIterable, Identifiable
```

## Casos

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
case vmaf
```

El VMAF medio.

### <a id="psnry" href="#psnry">`psnrY`</a>

```swift
case psnrY
```

El PSNR medio de la luminancia, en dB.

### <a id="ssim" href="#ssim">`ssim`</a>

```swift
case ssim
```

El SSIM medio.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

El identificador de la métrica.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

El nombre breve, para el menú.

### <a id="axistitle" href="#axistitle">`axisTitle`</a>

```swift
var axisTitle: String { get }
```

El título del eje vertical.

## Métodos

### <a id="value(from:)" href="#value(from:)">`value(from:)`</a>

```swift
func value(from result: VideoQualityAnalysisResult) -> Double?
```

El valor de la métrica en un análisis.

#### Parámetros

- `result`

  El análisis.

#### Devuelve

El valor, o `nil` si el análisis no lo contiene.

### <a id="formatted(_:)" href="#formatted(_:)">`formatted(_:)`</a>

```swift
func formatted(_ value: Double) -> String
```

El valor con los decimales y la unidad adecuados a la métrica, por ejemplo "93,25", "42,38 dB" o "0,9791".

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/es/qualitycurvegroupbuilder/)

  La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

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
