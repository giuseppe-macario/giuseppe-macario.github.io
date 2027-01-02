---
title: "SearchView"
description: "La sección Buscar codificaciones: encontrarlas escribiendo lo que se busca, por ejemplo «HEVC por hardware con VMAF superior a 90»."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/SearchView.swift#L15-L360"
---

La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).

```swift
struct SearchView: View
```

## Descripción general

La frase se convierte en un filtro, mostrado como etiquetas que se pueden quitar; los resultados se agrupan por vídeo, con los enlaces al análisis de cada codificación y al informe del vídeo. Los ejemplos bajo la descripción usan los vídeos de la Biblioteca. Véase [`ExperimentSearch`](/CodecLab/es/experimentsearch/) para saber cómo se interpreta la frase.

## Propiedades

### <a id="onshowanalysis" href="#onshowanalysis">`onShowAnalysis`</a>

```swift
let onShowAnalysis: (UUID) -> Void
```

Abre un análisis en Análisis de calidad.

### <a id="onshowreport" href="#onshowreport">`onShowReport`</a>

```swift
let onShowReport: (UUID) -> Void
```

Abre el informe sobre un archivo original.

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

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.
