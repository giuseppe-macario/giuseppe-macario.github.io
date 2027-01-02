---
title: "AnalysisFrameData"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L344-L351"
---

Los valores de cada fotograma de un análisis, guardados en un archivo aparte (véase [`FrameDataStore`](/CodecLab/es/framedatastore/)).

```swift
nonisolated struct AnalysisFrameData: Codable, Equatable, Sendable
```

## Descripción general

Los necesitan solo los gráficos a lo largo del vídeo y la comparación de fotogramas: se leen cuando la ficha del análisis los muestra, no al iniciar la app.

## Propiedades

### <a id="vmafperframe" href="#vmafperframe">`vmafPerFrame`</a>

```swift
var vmafPerFrame: [Double]
```

El VMAF de cada fotograma.

### <a id="framesizes" href="#framesizes">`frameSizes`</a>

```swift
var frameSizes: [Int]?
```

El tamaño de cada fotograma del vídeo codificado, en bytes, en el orden de visualización.

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
var frameTypes: String?
```

El tipo de cada fotograma ("IBBPBBP…"), en el mismo orden que [`frameSizes`](/CodecLab/es/analysisframedata/#framesizes).

## Véase también

### Análisis de calidad

- `struct` [`QualityAnalysisService`](/CodecLab/es/qualityanalysisservice/)

  El análisis de calidad: la comparación del vídeo codificado con el original, fotograma a fotograma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/es/videoqualityanalysisresult/)

  El resultado de un análisis de calidad: cuán fiel es el vídeo codificado al original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/es/qualityanalysisoutput/)

  El resultado de un análisis recién terminado: el resumen que se guarda en la lista de los análisis y los valores de cada fotograma, que se guardan aparte.

- `struct` [`VMAFPlan`](/CodecLab/es/vmafplan/)

  El modelo VMAF usado y el posible cambio de resolución antes del cálculo.

- `struct` [`VMAFFrameStatistics`](/CodecLab/es/vmafframestatistics/)

  Las estadísticas del VMAF por fotograma guardadas en el resultado: cuántos valores, mínimo y peor fotograma.

- `struct` [`VMAFReport`](/CodecLab/es/vmafreport/)

  El informe producido por libvmaf durante el análisis: las medias de las métricas y el VMAF de cada fotograma.

- `struct` [`QualityMetricSummary`](/CodecLab/es/qualitymetricsummary/)

  Las medias de las tres métricas de calidad en todo el vídeo: VMAF, PSNR de la luminancia y SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/es/framequantizationsample/)

  El QP (parámetro de cuantización) de un fotograma, tal como lo indica el codificador por software.

- `enum` [`FrameQuantizationParser`](/CodecLab/es/framequantizationparser/)

  La lectura del QP de cada fotograma a partir de los datos escritos por los codificadores por software: el registro de depuración de x264 y el archivo CSV de x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
