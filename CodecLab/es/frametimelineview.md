---
title: "FrameTimelineView"
description: "Los valores de cada fotograma a lo largo del vídeo, en gráficos sobre el mismo eje: VMAF, QP (solo por software) y tamaño o bitrate por segundo."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L522-L916"
---

Los valores de cada fotograma a lo largo del vídeo, en gráficos apilados sobre el mismo eje: VMAF, QP (solo para las codificaciones por software) y tamaño de los fotogramas o bitrate de cada segundo.

```swift
struct FrameTimelineView: View
```

## Descripción general

El puntero los atraviesa todos a la vez: así se ve si una caída de calidad coincide con un QP más alto, con fotogramas más pequeños o con un fotograma I. Un clic en la curva del VMAF abre la comparación de ese fotograma con el original.

## Propiedades

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
let vmaf: [Double]
```

El VMAF de cada fotograma.

### <a id="quantization" href="#quantization">`quantization`</a>

```swift
var quantization: [FrameQuantizationSample] = []
```

El QP de cada fotograma, en orden de visualización; vacío para VideoToolbox.

### <a id="framesizes" href="#framesizes">`frameSizes`</a>

```swift
var frameSizes: [Int] = []
```

El tamaño de cada fotograma, en bytes; vacío en los análisis que no lo registraban.

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
var frameTypes: String = ""
```

El tipo de cada fotograma, una letra por fotograma; vacío si no se conoce.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
var framesPerSecond: Double? = nil
```

La velocidad de fotogramas: sirve para el instante de cada fotograma y para el bitrate por segundo.

### <a id="startseconds" href="#startseconds">`startSeconds`</a>

```swift
var startSeconds: Double = 0
```

El instante del original en el que empieza la comparación (inicio del fragmento, o 0).

### <a id="onselectframe" href="#onselectframe">`onSelectFrame`</a>

```swift
var onSelectFrame: ((Int) -> Void)? = nil
```

Si está presente, un clic en la curva del VMAF abre la comparación del fotograma indicado.

### <a id="heightscale" href="#heightscale">`heightScale`</a>

```swift
var heightScale: CGFloat = 1
```

Cuánto más altos dibujar los gráficos: 1 en la ficha, más en la ventana ampliada.

### <a id="onenlarge" href="#onenlarge">`onEnlarge`</a>

```swift
var onEnlarge: (() -> Void)? = nil
```

Abre los gráficos en una ventana aparte; `nil` en la propia ventana.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Véase también

### Gráficos y componentes compartidos

- `struct` [`QualityCurveChartView`](/CodecLab/es/qualitycurvechartview/)

  La curva calidad/bitrate de un vídeo: una línea por configuración, un punto por codificación.

- `struct` [`FrameQuantizationView`](/CodecLab/es/framequantizationview/)

  El QP de las codificaciones por software: la media por tipo de fotograma (I, P, B) y la lista completa de los valores, fotograma a fotograma.

- `struct` [`FrameComparisonView`](/CodecLab/es/framecomparisonview/)

  La comparación visual de un fotograma: original y codificado uno al lado del otro, para ver con los propios ojos qué mide el VMAF.

- `struct` [`FrameComparison`](/CodecLab/es/framecomparison/)

  El mismo fotograma del original y del vídeo codificado, extraído de los dos archivos y listo para la comparación, con su VMAF.

- `struct` [`FrameDetailsReader`](/CodecLab/es/framedetailsreader/)

  Lee los valores por fotograma de un análisis (VMAF, tamaños, tipos, QP) y los pasa al contenido.

- `struct` [`LogBitrateAxis`](/CodecLab/es/logbitrateaxis/)

  El eje de los bitrates de los gráficos, en escala logarítmica, con valores intermedios legibles.

- `struct` [`ChartTooltip`](/CodecLab/es/charttooltip/)

  El recuadro con la información del punto señalado por el puntero en un gráfico.

- `struct` [`ChartPointerOverlay`](/CodecLab/es/chartpointeroverlay/)

  Una capa transparente sobre un gráfico, que sigue el puntero y los clics.

- `struct` [`EnlargeChartButton`](/CodecLab/es/enlargechartbutton/)

  El botón con las dos flechas que abre un gráfico en una ventana aparte, más grande.

- `struct` [`QualitySummaryView`](/CodecLab/es/qualitysummaryview/)

  El resumen de la calidad en la ficha de un experimento: las métricas del último análisis y el enlace «Vedi analisi» (Ver análisis) a la sección Análisis de calidad.

- `struct` [`QualityMetricsRow`](/CodecLab/es/qualitymetricsrow/)

  Las tres métricas medias de un análisis, una junto a otra.

- `struct` [`QualityMetricView`](/CodecLab/es/qualitymetricview/)

  El valor de una métrica de calidad (VMAF, PSNR o SSIM) con su título, tal como aparece en las fichas.

- `struct` [`MetadataRow`](/CodecLab/es/metadatarow/)

  Una fila «etiqueta → valor» de las tablas de información, por ejemplo «Chip → Apple M4» en Sistema.

- `struct` [`FlowLayout`](/CodecLab/es/flowlayout/)

  Dispone las vistas en filas, pasando a la siguiente cuando ya no hay espacio, como las palabras de un texto.

- `struct` [`ChartWindowView`](/CodecLab/es/chartwindowview/)

  La ventana de un gráfico ampliado, abierta con el botón «Ingrandisci» (Ampliar) (o con un clic en la curva) en Análisis de calidad.

- `enum` [`ChartWindowRequest`](/CodecLab/es/chartwindowrequest/)

  El gráfico que se abre en una ventana aparte: la curva calidad/bitrate de un vídeo o los gráficos a lo largo del vídeo de un análisis.

- `struct` [`QueueToolbarIndicator`](/CodecLab/es/queuetoolbarindicator/)

  El indicador de la cola en la barra de herramientas, visible desde cualquier sección mientras hay un trabajo.

- `struct` [`QueueStatusView`](/CodecLab/es/queuestatusview/)

  El estado de la cola de trabajos, debajo de los botones que la llenan: «Crea serie» (Crear serie) y «Crea esperimento» (Crear experimento) en Experimentos de vídeo, «Crea serie audio» (Crear serie de audio) en Experimentos de audio.

- `struct` [`ClipEditor`](/CodecLab/es/clipeditor/)

  El interruptor «Usa solo uno spezzone del file» (Usar solo un fragmento del archivo), con inicio y duración en segundos.

- `enum` [`MediaValueFormatter`](/CodecLab/es/mediavalueformatter/)

  La escritura de duraciones, tamaños y bitrates en el formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».
