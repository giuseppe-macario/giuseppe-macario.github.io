---
title: "ReportView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/ReportView.swift#L15-L306"
---

La sección Informes: el punto de llegada del trabajo sobre un archivo.

```swift
struct ReportView: View
```

## Descripción general

Se elige un archivo original y se lee su informe, escrito por CodecLab con los valores medidos: el archivo, las codificaciones, la calidad (clasificación, tiempos, tabla), el audio y, destacada, la mejor codificación entre las probadas. El informe se recalcula solo cuando cambian los experimentos o los análisis, y se puede copiar o guardar en Markdown.

## Propiedades

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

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

- `struct` [`AnalysisView`](/CodecLab/es/analysisview/)

  La sección Análisis de calidad: donde se leen los resultados de los análisis y se comparan las codificaciones.

- `struct` [`AudioView`](/CodecLab/es/audioview/)

  La sección Experimentos de audio: cuánto pesa la pista de audio de un archivo a distintos bitrates AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/es/audiopreviewplayer/)

  Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).
