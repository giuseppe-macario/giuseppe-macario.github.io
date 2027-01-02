---
title: "FrameQuantizationSample"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L56-L71"
---

El QP (parámetro de cuantización) de un fotograma, tal como lo indica el codificador por software.

```swift
nonisolated struct FrameQuantizationSample: Codable, Equatable, Identifiable, Sendable
```

## Descripción general

El QP dice cuánto ha «redondeado» el codificador los detalles de ese fotograma: cuanto más alto es, menos bits y más pérdida de calidad. Lo muestra el gráfico del QP a lo largo del vídeo, alineado con el VMAF, para entender si una caída de calidad se debe a una cuantización más fuerte. VideoToolbox no proporciona este dato.

## Propiedades

### <a id="encodeorder" href="#encodeorder">`encodeOrder`</a>

```swift
let encodeOrder: Int
```

La posición del fotograma en el orden de codificación (0, 1, 2, …).

### <a id="pictureordercount" href="#pictureordercount">`pictureOrderCount`</a>

```swift
let pictureOrderCount: Int
```

El Picture Order Count, que establece el orden de visualización dentro de un GOP.

### <a id="frametype" href="#frametype">`frameType`</a>

```swift
let frameType: String
```

El tipo de fotograma: "I", "P" o "B".

### <a id="qp" href="#qp">`qp`</a>

```swift
let qp: Double
```

El QP medio del fotograma.

### <a id="displayorder" href="#displayorder">`displayOrder`</a>

```swift
var displayOrder = 0
```

La posición en el vídeo (0, 1, 2, …), calculada por [`FrameQuantizationParser`](/CodecLab/es/framequantizationparser/).

### <a id="id" href="#id">`id`</a>

```swift
var id: Int { get }
```

El identificador de la muestra: su posición en el orden de codificación.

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

- `enum` [`FrameQuantizationParser`](/CodecLab/es/framequantizationparser/)

  La lectura del QP de cada fotograma a partir de los datos escritos por los codificadores por software: el registro de depuración de x264 y el archivo CSV de x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
