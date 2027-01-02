---
title: "FrameSizeStatistics"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L360-L397"
---

Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

```swift
enum FrameSizeStatistics
```

## Descripción general

Los usa el gráfico «Dimensione dei fotogrammi / Bitrate al secondo» (Tamaño de los fotogramas / Bitrate por segundo), que muestra dónde ha gastado más bits el codificador.

## Métodos de tipo

### <a id="bitratepersecondkbps(framesizes:framespersecond:)" href="#bitratepersecondkbps(framesizes:framespersecond:)">`bitratePerSecondKbps(frameSizes:framesPerSecond:)`</a>

```swift
static func bitratePerSecondKbps(
    frameSizes: [Int],
    framesPerSecond: Double
) -> [Double]
```

El bitrate de cada segundo de vídeo.

Los fotogramas se agrupan por segundo según la velocidad de fotogramas; el último grupo puede durar menos de un segundo, y su bitrate tiene en cuenta la duración real.

#### Parámetros

- `frameSizes`

  El tamaño de cada fotograma, en bytes, en el orden de visualización.

- `framesPerSecond`

  La velocidad de fotogramas.

#### Devuelve

El bitrate de cada segundo, en kb/s; vacío si la velocidad de fotogramas no es válida.

## Véase también

### Análisis de calidad

- `struct` [`QualityAnalysisService`](/CodecLab/es/qualityanalysisservice/)

  El análisis de calidad: la comparación del vídeo codificado con el original, fotograma a fotograma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/es/videoqualityanalysisresult/)

  El resultado de un análisis de calidad: cuán fiel es el vídeo codificado al original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/es/qualityanalysisoutput/)

  El resultado de un análisis recién terminado: el resumen que se guarda en la lista de los análisis y los valores de cada fotograma, que se guardan aparte.

- `struct` [`AnalysisFrameData`](/CodecLab/es/analysisframedata/)

  Los valores de cada fotograma de un análisis, guardados en un archivo aparte (véase [`FrameDataStore`](/CodecLab/es/framedatastore/)).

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
