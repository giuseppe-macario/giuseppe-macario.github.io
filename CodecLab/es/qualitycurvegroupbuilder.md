---
title: "QualityCurveGroupBuilder"
description: "La construcción de los grupos de curvas: agrupa los análisis guardados por vídeo y fragmento y, para cada experimento, usa el más reciente."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L174-L262"
---

La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

```swift
enum QualityCurveGroupBuilder
```

## Métodos de tipo

### <a id="build(results:experiments:metric:)" href="#build(results:experiments:metric:)">`build(results:experiments:metric:)`</a>

```swift
static func build(
    results: [VideoQualityAnalysisResult],
    experiments: [EncodingExperiment],
    metric: QualityCurveMetric
) -> [QualityCurveGroup]
```

Agrupa los análisis por archivo original y fragmento y obtiene de ellos los puntos de las curvas.

Para cada experimento vale el análisis más reciente. Los análisis sin bitrate efectivo o sin valor de la métrica no dan puntos.

#### Parámetros

- `results`

  Los análisis.

- `experiments`

  Los experimentos, para remontarse al archivo original.

- `metric`

  La métrica del eje vertical.

#### Devuelve

Los grupos, por orden de nombre.

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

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
