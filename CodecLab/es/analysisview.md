---
title: "AnalysisView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AnalysisView.swift#L15-L747"
---

La sección Análisis de calidad: donde se leen los resultados de los análisis y se comparan las codificaciones.

```swift
struct AnalysisView: View
```

## Descripción general

Arriba, para el vídeo elegido, la curva calidad/bitrate de cada configuración, con el BD-rate que resume cuánto bitrate ahorra una configuración respecto a otra. Debajo, una ficha para cada análisis: las métricas medias, el VMAF, el QP y el tamaño de cada fotograma a lo largo del vídeo, y la comparación visual de un fotograma con el original. La guía, cerrada al principio, explica los parámetros de codificación y las métricas.

## Propiedades

### <a id="analysistoshowid" href="#analysistoshowid">`analysisToShowID`</a>

```swift
@Binding var analysisToShowID: UUID?
```

El análisis al que ir al abrir, desde «Vedi analisi» (Ver análisis) en Experimentos de vídeo; vuelve a `nil` después del desplazamiento.

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Abre la sección Informe sobre el archivo original indicado.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Propiedades de tipo

### <a id="guidemarkdown" href="#guidemarkdown">`guideMarkdown`</a>

```swift
static var guideMarkdown: String { get }
```

La guía en Markdown, para copiarla o guardarla.

## Véase también

### Secciones de la ventana

- `struct` [`SystemView`](/CodecLab/es/systemview/)

  La sección Sistema, la primera que se ve: qué hay en el Mac y qué necesita CodecLab.

- `struct` [`LibraryView`](/CodecLab/es/libraryview/)

  La sección Biblioteca: los archivos originales con los que trabajar.

- `struct` [`SourceDetailView`](/CodecLab/es/sourcedetailview/)

  El detalle del archivo seleccionado en la Biblioteca: contenedor, pistas, bitrate y análisis del vídeo original.

- `struct` [`MediaDetailsView`](/CodecLab/es/mediadetailsview/)

  La información del contenedor y las pistas de un archivo, con el análisis del bitrate (constante o variable).

- `struct` [`ExperimentsView`](/CodecLab/es/experimentsview/)

  La sección Experimentos de vídeo: donde se preparan y se lanzan las codificaciones.

- `struct` [`AudioView`](/CodecLab/es/audioview/)

  La sección Experimentos de audio: cuánto pesa la pista de audio de un archivo a distintos bitrates AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/es/audiopreviewplayer/)

  Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).
