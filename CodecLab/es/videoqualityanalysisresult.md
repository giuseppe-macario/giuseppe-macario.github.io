---
title: "VideoQualityAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L164-L316"
---

El resultado de un análisis de calidad: cuán fiel es el vídeo codificado al original.

```swift
struct VideoQualityAnalysisResult: Identifiable, Codable
```

## Descripción general

Contiene las medias de VMAF, PSNR y SSIM, las estadísticas del VMAF por fotograma (mínimo, peor fotograma), el bitrate efectivo, la estructura de los fotogramas y una copia de los ajustes de codificación, así el resultado sigue siendo legible aunque el experimento cambie.

Los valores de cada fotograma (VMAF, tamaños, tipos) no están aquí, sino en un archivo aparte ([`AnalysisFrameData`](/CodecLab/es/analysisframedata/), guardado por [`FrameDataStore`](/CodecLab/es/framedatastore/)), que se lee solo al abrir el gráfico a lo largo del vídeo: así la lista de los análisis sigue siendo pequeña incluso con vídeos largos.

## Inicializadores

### <a id="init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)" href="#init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)">`init(experiment:report:plan:originalFrameCount:outputFrameCount:analysisDurationSeconds:outputFileSizeBytes:videoBitrateBitsPerSecond:frameTypeSummary:framesPerSecond:)`</a>

```swift
init(
    experiment: EncodingExperiment,
    report: VMAFReport,
    plan: VMAFPlan = VMAFPlan(model: VMAFPlan.defaultModel, scaledWidth: nil, scaledHeight: nil),
    originalFrameCount: Int? = nil,
    outputFrameCount: Int? = nil,
    analysisDurationSeconds: Double,
    outputFileSizeBytes: Int64? = nil,
    videoBitrateBitsPerSecond: Int64? = nil,
    frameTypeSummary: VideoFrameTypeSummary? = nil,
    framesPerSecond: Double? = nil
)
```

Crea el resultado de un análisis recién terminado.

#### Parámetros

- `experiment`

  El experimento analizado.

- `report`

  El informe de libvmaf.

- `plan`

  El modelo VMAF y la posible ampliación que se han usado.

- `originalFrameCount`

  El número de fotogramas del original.

- `outputFrameCount`

  El número de fotogramas del vídeo codificado.

- `analysisDurationSeconds`

  El tiempo empleado, en segundos.

- `outputFileSizeBytes`

  El tamaño del vídeo codificado, en bytes.

- `videoBitrateBitsPerSecond`

  El bitrate efectivo de la pista de vídeo.

- `frameTypeSummary`

  Cuántos fotogramas I, P y B contiene el vídeo codificado.

- `framesPerSecond`

  La velocidad de fotogramas del vídeo codificado.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

El identificador del análisis.

### <a id="experimentid" href="#experimentid">`experimentID`</a>

```swift
let experimentID: UUID
```

El experimento analizado.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
let outputFileName: String
```

El nombre del archivo codificado en el momento del análisis.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

La fecha del análisis.

### <a id="analysisdurationseconds" href="#analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
let analysisDurationSeconds: Double
```

El tiempo empleado en el análisis, en segundos, sin contar las pausas.

### <a id="originalframecount" href="#originalframecount">`originalFrameCount`</a>

```swift
let originalFrameCount: Int?
```

El número de fotogramas del original (o del fragmento).

### <a id="outputframecount" href="#outputframecount">`outputFrameCount`</a>

```swift
let outputFrameCount: Int?
```

El número de fotogramas del vídeo codificado.

### <a id="outputfilesizebytes" href="#outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
let outputFileSizeBytes: Int64?
```

El tamaño del vídeo codificado, en bytes.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
let videoBitrateBitsPerSecond: Int64?
```

El bitrate efectivo de la pista de vídeo codificada, en bits por segundo: el eje horizontal de las curvas.

### <a id="encodingsettings" href="#encodingsettings">`encodingSettings`</a>

```swift
let encodingSettings: EncodingSettings
```

Una copia de los ajustes de codificación, conservada junto con el resultado.

### <a id="frametypesummary" href="#frametypesummary">`frameTypeSummary`</a>

```swift
let frameTypeSummary: VideoFrameTypeSummary?
```

Cuántos fotogramas I, P y B contiene el vídeo codificado.

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

El número de fotogramas comparados.

### <a id="summary" href="#summary">`summary`</a>

```swift
let summary: QualityMetricSummary
```

Las medias de VMAF, PSNR-Y y SSIM.

### <a id="vmafframecount" href="#vmafframecount">`vmafFrameCount`</a>

```swift
let vmafFrameCount: Int
```

El número de valores de VMAF por fotograma (guardados en [`AnalysisFrameData`](/CodecLab/es/analysisframedata/)).

### <a id="vmafminimum" href="#vmafminimum">`vmafMinimum`</a>

```swift
let vmafMinimum: Double?
```

El VMAF del peor fotograma.

### <a id="worstframeindex" href="#worstframeindex">`worstFrameIndex`</a>

```swift
let worstFrameIndex: Int?
```

El fotograma con el VMAF más bajo (contado desde el inicio del vídeo o del fragmento).

### <a id="vmafat1080p" href="#vmafat1080p">`vmafAt1080p`</a>

```swift
let vmafAt1080p: Bool?
```

Verdadero si el VMAF se ha calculado después de ampliar los vídeos al formato 1080p, como requiere el modelo (PSNR y SSIM se quedan en la resolución original). Nil en los análisis hechos antes de este cambio.

### <a id="vmafmodel" href="#vmafmodel">`vmafModel`</a>

```swift
let vmafModel: String?
```

El modelo VMAF usado; `nil` en los análisis más antiguos, que no lo registraban.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double?
```

La velocidad de fotogramas del vídeo codificado.

## Enumeración <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casos de CodingKeys

### <a id="codingkeys/id" href="#codingkeys/id">`id`</a>

```swift
case id
```

### <a id="codingkeys/experimentid" href="#codingkeys/experimentid">`experimentID`</a>

```swift
case experimentID
```

### <a id="codingkeys/outputfilename" href="#codingkeys/outputfilename">`outputFileName`</a>

```swift
case outputFileName
```

### <a id="codingkeys/analyzedat" href="#codingkeys/analyzedat">`analyzedAt`</a>

```swift
case analyzedAt
```

### <a id="codingkeys/analysisdurationseconds" href="#codingkeys/analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
case analysisDurationSeconds
```

### <a id="codingkeys/originalframecount" href="#codingkeys/originalframecount">`originalFrameCount`</a>

```swift
case originalFrameCount
```

### <a id="codingkeys/outputframecount" href="#codingkeys/outputframecount">`outputFrameCount`</a>

```swift
case outputFrameCount
```

### <a id="codingkeys/outputfilesizebytes" href="#codingkeys/outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
case outputFileSizeBytes
```

### <a id="codingkeys/videobitratebitspersecond" href="#codingkeys/videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
case videoBitrateBitsPerSecond
```

### <a id="codingkeys/encodingsettings" href="#codingkeys/encodingsettings">`encodingSettings`</a>

```swift
case encodingSettings
```

### <a id="codingkeys/frametypesummary" href="#codingkeys/frametypesummary">`frameTypeSummary`</a>

```swift
case frameTypeSummary
```

### <a id="codingkeys/comparedframecount" href="#codingkeys/comparedframecount">`comparedFrameCount`</a>

```swift
case comparedFrameCount
```

### <a id="codingkeys/summary" href="#codingkeys/summary">`summary`</a>

```swift
case summary
```

### <a id="codingkeys/vmafframecount" href="#codingkeys/vmafframecount">`vmafFrameCount`</a>

```swift
case vmafFrameCount
```

### <a id="codingkeys/vmafminimum" href="#codingkeys/vmafminimum">`vmafMinimum`</a>

```swift
case vmafMinimum
```

### <a id="codingkeys/worstframeindex" href="#codingkeys/worstframeindex">`worstFrameIndex`</a>

```swift
case worstFrameIndex
```

### <a id="codingkeys/vmafat1080p" href="#codingkeys/vmafat1080p">`vmafAt1080p`</a>

```swift
case vmafAt1080p
```

### <a id="codingkeys/vmafmodel" href="#codingkeys/vmafmodel">`vmafModel`</a>

```swift
case vmafModel
```

### <a id="codingkeys/framespersecond" href="#codingkeys/framespersecond">`framesPerSecond`</a>

```swift
case framesPerSecond
```

## Véase también

### Análisis de calidad

- `struct` [`QualityAnalysisService`](/CodecLab/es/qualityanalysisservice/)

  El análisis de calidad: la comparación del vídeo codificado con el original, fotograma a fotograma.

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.
