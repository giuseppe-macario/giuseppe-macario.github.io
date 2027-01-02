---
title: "ReportBuilder"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L115-L682"
---

La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

```swift
enum ReportBuilder
```

## Descripción general

El informe expone hechos y aplica un único criterio, declarado: describe el archivo original y las codificaciones realizadas, recoge la clasificación por VMAF medio, los tiempos y una tabla, e indica la mejor codificación entre las probadas (véase [`QualityInsights`](/CodecLab/es/qualityinsights/)). Se actualiza solo cuando cambian los experimentos o los análisis.

## Métodos de tipo

### <a id="report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)" href="#report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)">`report(sourceName:item:document:fileFingerprint:experiments:analyses:audioExperiments:)`</a>

```swift
static func report(
    sourceName: String,
    item: MediaLibraryItem?,
    document: FFprobeDocument?,
    fileFingerprint: FileFingerprint? = nil,
    experiments: [EncodingExperiment],
    analyses: [VideoQualityAnalysisResult],
    audioExperiments: [AudioExperiment]
) -> AnalysisReport
```

Prepara el informe sobre un archivo original.

Las secciones sin datos (por ejemplo, el audio, si no hay experimentos de audio) se omiten.

#### Parámetros

- `sourceName`

  El nombre del archivo original.

- `item`

  El elemento de la Biblioteca, si todavía existe.

- `document`

  La información leída ahora por FFprobe; `nil` si el archivo no es accesible.

- `fileFingerprint`

  La huella actual del archivo: los análisis guardados del vídeo original se usan solo si coinciden; `nil` si el archivo no es accesible (se usan los guardados).

- `experiments`

  Los experimentos de vídeo del archivo.

- `analyses`

  Los análisis de esos experimentos.

- `audioExperiments`

  Los experimentos de audio del archivo.

#### Devuelve

El informe, con la mejor codificación entre las probadas, si la hay.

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

- `struct` [`AnalysisReport`](/CodecLab/es/analysisreport/)

  El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.
