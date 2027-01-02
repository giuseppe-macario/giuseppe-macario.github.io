---
title: "AnalysisReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L63-L104"
---

El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

```swift
struct AnalysisReport
```

## Descripción general

Se lee en la sección Informes y se puede copiar o guardar en Markdown. Contiene las secciones y, al final, la mejor codificación entre las probadas con el criterio usado para elegirla.

## Propiedades

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

El nombre del archivo original.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

La fecha de creación.

### <a id="sections" href="#sections">`sections`</a>

```swift
var sections: [ReportSection]
```

Las secciones, en el orden en que se leen.

### <a id="recommendation" href="#recommendation">`recommendation`</a>

```swift
var recommendation: String? = nil
```

La recomendación final, calculada por CodecLab y destacada al final del informe.

### <a id="recommendationcriterion" href="#recommendationcriterion">`recommendationCriterion`</a>

```swift
var recommendationCriterion: String? = nil
```

El criterio con el que se ha elegido la mejor codificación, en un párrafo aparte y con menos relieve; `nil` si ninguna codificación alcanza el umbral (la elección es entonces la más alta, y ya lo dice la recomendación).

### <a id="markdown" href="#markdown">`markdown`</a>

```swift
var markdown: String { get }
```

El informe en Markdown, para copiarlo o guardarlo.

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

- `enum` [`QualityInsights`](/CodecLab/es/qualityinsights/)

  Los dos juicios del informe sobre la calidad, deliberadamente sencillos: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas.

- `enum` [`ReportBuilder`](/CodecLab/es/reportbuilder/)

  La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.
