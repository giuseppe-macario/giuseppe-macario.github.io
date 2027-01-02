---
title: "VMAFReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L36-L86"
---

El informe producido por libvmaf durante el análisis: las medias de las métricas y el VMAF de cada fotograma.

```swift
struct VMAFReport: Decodable
```

## Descripción general

El VMAF fotograma a fotograma sirve para encontrar los peores momentos, que la media oculta, y para dibujar el gráfico del VMAF a lo largo del vídeo.

## Inicializadores

### <a id="init(comparedframecount:vmafperframe:pooledmetrics:)" href="#init(comparedframecount:vmafperframe:pooledmetrics:)">`init(comparedFrameCount:vmafPerFrame:pooledMetrics:)`</a>

```swift
init(
    comparedFrameCount: Int,
    vmafPerFrame: [Double],
    pooledMetrics: QualityMetricSummary
)
```

Crea un informe a partir de sus valores.

Sirve para combinar dos informes: cuando el vídeo se amplía a 1080p, el VMAF procede de un cálculo y el PSNR y el SSIM, de otro.

#### Parámetros

- `comparedFrameCount`

  El número de fotogramas comparados.

- `vmafPerFrame`

  El VMAF de cada fotograma.

- `pooledMetrics`

  Las medias de las métricas.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

Lee el informe, ordena los fotogramas y redondea el VMAF a dos decimales, que bastan y reducen mucho el espacio ocupado en los archivos guardados.

## Propiedades

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

El número de fotogramas comparados.

### <a id="vmafperframe" href="#vmafperframe">`vmafPerFrame`</a>

```swift
let vmafPerFrame: [Double]
```

El VMAF de cada fotograma, en orden, redondeado a dos decimales.

### <a id="pooledmetrics" href="#pooledmetrics">`pooledMetrics`</a>

```swift
let pooledMetrics: QualityMetricSummary
```

Las medias de las métricas.

## Enumeración <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casos de CodingKeys

### <a id="codingkeys/frames" href="#codingkeys/frames">`frames`</a>

```swift
case frames
```

### <a id="codingkeys/pooledmetrics" href="#codingkeys/pooledmetrics">`pooledMetrics`</a>

```swift
case pooledMetrics = "pooled_metrics"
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
