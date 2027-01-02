---
title: "FrameComparison"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AnalysisView.swift#L753-L766"
---

El mismo fotograma del original y del vídeo codificado, extraído de los dos archivos y listo para la comparación, con su VMAF.

```swift
struct FrameComparison: Identifiable
```

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

El identificador de la comparación.

### <a id="frameindex" href="#frameindex">`frameIndex`</a>

```swift
let frameIndex: Int
```

El número del fotograma, contado como en libvmaf.

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
let vmaf: Double
```

El VMAF del fotograma.

### <a id="isworst" href="#isworst">`isWorst`</a>

```swift
let isWorst: Bool
```

Verdadero si es el peor fotograma del análisis.

### <a id="original" href="#original">`original`</a>

```swift
let original: NSImage
```

El fotograma del original.

### <a id="encoded" href="#encoded">`encoded`</a>

```swift
let encoded: NSImage
```

El fotograma del vídeo codificado.

## Véase también

### Gráficos y componentes compartidos

- `struct` [`QualityCurveChartView`](/CodecLab/es/qualitycurvechartview/)

  La curva calidad/bitrate de un vídeo: una línea por configuración, un punto por codificación.

- `struct` [`FrameTimelineView`](/CodecLab/es/frametimelineview/)

  Los valores de cada fotograma a lo largo del vídeo, en gráficos apilados sobre el mismo eje: VMAF, QP (solo para las codificaciones por software) y tamaño de los fotogramas o bitrate de cada segundo.

- `struct` [`FrameQuantizationView`](/CodecLab/es/framequantizationview/)

  El QP de las codificaciones por software: la media por tipo de fotograma (I, P, B) y la lista completa de los valores, fotograma a fotograma.

- `struct` [`FrameComparisonView`](/CodecLab/es/framecomparisonview/)

  La comparación visual de un fotograma: original y codificado uno al lado del otro, para ver con los propios ojos qué mide el VMAF.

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
