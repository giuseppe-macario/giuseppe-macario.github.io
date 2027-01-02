---
title: "FrameQuantizationParser"
description: "La lectura del QP de cada fotograma a partir de los datos de los codificadores por software: el registro de depuración de x264 y el CSV de x265."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L470-L591"
---

La lectura del QP de cada fotograma a partir de los datos escritos por los codificadores por software: el registro de depuración de x264 y el archivo CSV de x265.

```swift
enum FrameQuantizationParser
```

## Descripción general

Los codificadores enumeran los fotogramas en el orden en que los codifican, que con los fotogramas B no es aquel en que se ven: el lector los devuelve al orden de visualización, para alinearlos con el VMAF.

## Métodos de tipo

### <a id="indisplayorder(_:)" href="#indisplayorder(_:)">`inDisplayOrder(_:)`</a>

```swift
static func inDisplayOrder(_ samples: [FrameQuantizationSample]) -> [FrameQuantizationSample]
```

Pone los fotogramas en el orden en que se muestran y numera su posición.

El POC vuelve a empezar desde cero en cada IDR (con x264, en cada GOP cerrado): por eso los fotogramas se dividen en grupos siguiendo el orden de codificación y se ordenan por POC dentro de cada grupo.

#### Parámetros

- `samples`

  Las muestras, en cualquier orden.

#### Devuelve

Las muestras en orden de visualización, con [`displayOrder`](/CodecLab/es/framequantizationsample/#displayorder) establecido.

### <a id="parseh264debuglog(_:)" href="#parseh264debuglog(_:)">`parseH264DebugLog(_:)`</a>

```swift
static func parseH264DebugLog(_ log: String) -> [FrameQuantizationSample]
```

Lee el QP del registro de depuración de libx264.

Las líneas útiles son del tipo `frame= 3 QP=24.00 NAL=2 Slice:B Poc:4 …`; las demás se ignoran.

#### Parámetros

- `log`

  El contenido de stderr de la codificación.

#### Devuelve

Las muestras, en orden de visualización.

### <a id="parsehevccsv(at:)" href="#parsehevccsv(at:)">`parseHEVCCSV(at:)`</a>

```swift
static func parseHEVCCSV(at url: URL) -> [FrameQuantizationSample]
```

Lee el QP del archivo CSV de libx265, con las columnas "Encode Order", "Type", "POC" y "QP".

#### Parámetros

- `url`

  El archivo CSV.

#### Devuelve

Las muestras, en orden de visualización; una lista vacía si el archivo no es legible o no tiene las columnas esperadas.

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

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
