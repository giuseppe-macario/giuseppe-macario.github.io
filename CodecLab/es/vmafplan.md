---
title: "VMAFPlan"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L98-L153"
---

El modelo VMAF usado y el posible cambio de resolución antes del cálculo.

```swift
struct VMAFPlan: Equatable
```

## Descripción general

CodecLab usa los modelos VMAF v1 de Netflix (junio de 2026). El modelo predeterminado está calibrado para un vídeo 1080p visto desde tres veces la altura de la pantalla (3H): los vídeos que caben en un recuadro de 1920×1080 (1080×1920 si son verticales) se amplían hasta llenarlo, sin deformarlos. Los vídeos 4K usan el modelo para el 4K visto de cerca (1,5H), a su propia resolución.

El VMAF se calcula siempre a 10 bits, como recomienda Netflix para los modelos v1.

## Propiedades

### <a id="model" href="#model">`model`</a>

```swift
let model: String
```

El modelo que se va a usar.

### <a id="scaledwidth" href="#scaledwidth">`scaledWidth`</a>

```swift
let scaledWidth: Int?
```

La anchura a la que se llevan los dos vídeos antes del VMAF; `nil` para dejarlos como están.

### <a id="scaledheight" href="#scaledheight">`scaledHeight`</a>

```swift
let scaledHeight: Int?
```

La altura a la que se llevan los dos vídeos antes del VMAF; `nil` para dejarlos como están.

### <a id="scalefilter" href="#scalefilter">`scaleFilter`</a>

```swift
var scaleFilter: String? { get }
```

El filtro `scale` de FFmpeg, bicúbico como se recomienda para el VMAF; `nil` sin cambio de resolución.

### <a id="isupscaled" href="#isupscaled">`isUpscaled`</a>

```swift
var isUpscaled: Bool { get }
```

Verdadero si los vídeos se amplían antes del VMAF.

## Propiedades de tipo

### <a id="defaultmodel" href="#defaultmodel">`defaultModel`</a>

```swift
static let defaultModel = "vmaf_v1.0.16_3d0h"
```

El modelo predeterminado de libvmaf: VMAF v1, 1080p visto a 3H, puntuaciones de 0 a 100.

### <a id="model4k" href="#model4k">`model4K`</a>

```swift
static let model4K = "vmaf_v1.0.16_1d5h_2160"
```

El modelo de libvmaf para los vídeos 4K: VMAF v1, 2160p visto a 1,5H, puntuaciones de 0 a 100.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
static let pixelFormat = "yuv420p10le"
```

El formato de píxeles en que se calcula el VMAF: 10 bits, como se recomienda para los modelos v1.

## Métodos de tipo

### <a id="forvideo(width:height:)" href="#forvideo(width:height:)">`forVideo(width:height:)`</a>

```swift
static func forVideo(
    width: Int?,
    height: Int?
) -> VMAFPlan
```

Elige el modelo y la resolución para un vídeo.

#### Parámetros

- `width`

  La anchura del vídeo codificado.

- `height`

  La altura del vídeo codificado.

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
