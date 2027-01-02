---
title: "MediaValueFormatter"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/SharedViews.swift#L455-L511"
---

La escritura de duraciones, tamaños y bitrates en el formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».

```swift
nonisolated enum MediaValueFormatter
```

## Descripción general

Las funciones son puras, sin estado: se pueden usar desde cualquier contexto.

## Métodos de tipo

### <a id="duration(_:)" href="#duration(_:)">`duration(_:)`</a>

```swift
static func duration(_ seconds: Double) -> String
```

Una duración, por ejemplo "1:05" o "1:02:05".

#### Parámetros

- `seconds`

  La duración, en segundos.

#### Devuelve

Minutos y segundos, con las horas solo si hacen falta; "—" si el valor no es válido.

### <a id="timecode(_:)" href="#timecode(_:)">`timecode(_:)`</a>

```swift
static func timecode(_ seconds: Double) -> String
```

Un instante con décimas de segundo, por ejemplo "0:04,3" o "1:12,0".

#### Parámetros

- `seconds`

  El instante, en segundos.

#### Devuelve

El texto; "—" si el valor no es válido.

### <a id="bytes(_:)" href="#bytes(_:)">`bytes(_:)`</a>

```swift
static func bytes(_ bytes: Int64) -> String
```

Un tamaño de archivo, por ejemplo "1,5 MB".

#### Parámetros

- `bytes`

  El tamaño, en bytes.

#### Devuelve

El texto, en el formato del Finder.

### <a id="bitrate(_:)" href="#bitrate(_:)">`bitRate(_:)`</a>

```swift
static func bitRate(_ bitsPerSecond: Int64) -> String
```

Un bitrate: "950 kb/s" por debajo de 1 Mb/s, "1,5 Mb/s" a partir de 1 Mb/s.

El umbral se aplica después del redondeo: 999,6 kb/s se convierte en "1,0 Mb/s". El separador decimal es el del idioma del sistema.

#### Parámetros

- `bitsPerSecond`

  El bitrate, en bits por segundo.

#### Devuelve

El texto.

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
