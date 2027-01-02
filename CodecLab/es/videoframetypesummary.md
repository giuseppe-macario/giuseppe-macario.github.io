---
title: "VideoFrameTypeSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L293-L328"
---

Cuántos fotogramas I, P y B contiene un vídeo.

```swift
struct VideoFrameTypeSummary: Codable, Equatable, Sendable
```

## Descripción general

Los fotogramas I son imágenes completas; los P y los B se construyen a partir de otros fotogramas y cuestan mucho menos. La proporción indica cómo ha estructurado el vídeo el codificador: por ejemplo, VideoToolbox no suele usar fotogramas B.

## Inicializadores

### <a id="init(frametypes:)" href="#init(frametypes:)">`init(frameTypes:)`</a>

```swift
init(frameTypes: [String])
```

Cuenta los fotogramas de cada tipo.

#### Parámetros

- `frameTypes`

  El tipo de cada fotograma: "I", "P", "B" u otro.

## Propiedades

### <a id="iframes" href="#iframes">`iFrames`</a>

```swift
let iFrames: Int
```

Los fotogramas I, codificados sin referencias a otros.

### <a id="pframes" href="#pframes">`pFrames`</a>

```swift
let pFrames: Int
```

Los fotogramas P, predichos a partir de fotogramas anteriores.

### <a id="bframes" href="#bframes">`bFrames`</a>

```swift
let bFrames: Int
```

Los fotogramas B, predichos a partir de fotogramas anteriores y posteriores.

### <a id="otherframes" href="#otherframes">`otherFrames`</a>

```swift
let otherFrames: Int
```

Los fotogramas de otro tipo o de tipo desconocido.

### <a id="totalframes" href="#totalframes">`totalFrames`</a>

```swift
var totalFrames: Int { get }
```

El número total de fotogramas.

### <a id="ipercentage" href="#ipercentage">`iPercentage`</a>

```swift
var iPercentage: Double { get }
```

El porcentaje de fotogramas I (0–100).

### <a id="ppercentage" href="#ppercentage">`pPercentage`</a>

```swift
var pPercentage: Double { get }
```

El porcentaje de fotogramas P (0–100).

### <a id="bpercentage" href="#bpercentage">`bPercentage`</a>

```swift
var bPercentage: Double { get }
```

El porcentaje de fotogramas B (0–100).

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

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.
