---
title: "QualityMetricSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L11-L30"
---

Las medias de las tres métricas de calidad en todo el vídeo: VMAF, PSNR de la luminancia y SSIM.

```swift
struct QualityMetricSummary: Codable
```

## Descripción general

Son los números principales de cada análisis, los de las fichas y las curvas.

## Propiedades

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
let vmaf: Statistics?
```

VMAF (0–100).

### <a id="psnry" href="#psnry">`psnrY`</a>

```swift
let psnrY: Statistics?
```

PSNR de la luminancia, en dB.

### <a id="ssim" href="#ssim">`ssim`</a>

```swift
let ssim: Statistics?
```

SSIM (0–1), calculado por libvmaf con la función "float_ssim".

## Estructura <a id="statistics" href="#statistics">`Statistics`</a>

```swift
struct Statistics: Codable
```

Las estadísticas de una métrica: CodecLab usa solo la media.

## Propiedades de Statistics

### <a id="statistics/mean" href="#statistics/mean">`mean`</a>

```swift
let mean: Double?
```

La media de todos los fotogramas.

## Enumeración <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casos de CodingKeys

### <a id="codingkeys/vmaf" href="#codingkeys/vmaf">`vmaf`</a>

```swift
case vmaf
```

### <a id="codingkeys/psnry" href="#codingkeys/psnry">`psnrY`</a>

```swift
case psnrY = "psnr_y"
```

### <a id="codingkeys/ssim" href="#codingkeys/ssim">`ssim`</a>

```swift
case ssim = "float_ssim"
```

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

- `struct` [`FrameQuantizationSample`](/CodecLab/es/framequantizationsample/)

  El QP (parámetro de cuantización) de un fotograma, tal como lo indica el codificador por software.

- `enum` [`FrameQuantizationParser`](/CodecLab/es/framequantizationparser/)

  La lectura del QP de cada fotograma a partir de los datos escritos por los codificadores por software: el registro de depuración de x264 y el archivo CSV de x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
