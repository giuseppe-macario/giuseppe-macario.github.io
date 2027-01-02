---
title: "QualityCurveGroup"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L161-L170"
---

Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

```swift
struct QualityCurveGroup: Identifiable
```

## Descripción general

Solo estos son comparables entre sí: cada grupo tiene su propio gráfico en Análisis de calidad.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id: String
```

El identificador del grupo: archivo original y fragmento.

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

El nombre del grupo: el archivo original, con el fragmento si lo hay.

### <a id="points" href="#points">`points`</a>

```swift
let points: [QualityCurvePoint]
```

Los puntos de las curvas: uno por experimento, del análisis más reciente.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
let analyses: [VideoQualityAnalysisResult]
```

Los análisis del grupo, en el orden de las comparaciones (véase [`comparisonOrder(_:_:)`](/CodecLab/es/encodingsettings/#comparisonorder%28_:_:%29)).

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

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
