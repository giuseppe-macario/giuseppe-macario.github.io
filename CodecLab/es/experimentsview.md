---
title: "ExperimentsView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/ExperimentsView.swift#L20-L684"
---

La sección Experimentos de vídeo: donde se preparan y se lanzan las codificaciones.

```swift
struct ExperimentsView: View
```

## Descripción general

Se elige el archivo original y se configuran códec, perfil, codificador, control del bitrate, audio y fragmento opcional (GOP y, por software, fotogramas B en la misma línea). Después, con los dos botones, uno debajo del otro:

- «Crea esperimento» (Crear experimento) prepara una sola codificación con los ajustes elegidos;
- «Crea serie hardware / software» (Crear serie hardware / software) prepara hasta ocho codificaciones, con bitrates adecuados al vídeo, para comparar los dos codificadores.

Las codificaciones y los análisis se inician en cola. Debajo, la lista de los experimentos guardados, con estado, medidas, resumen de la calidad y enlace al análisis.

## Propiedades

### <a id="onshowanalysis" href="#onshowanalysis">`onShowAnalysis`</a>

```swift
let onShowAnalysis: (UUID) -> Void
```

Abre la sección Análisis de calidad en el análisis indicado.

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

- `struct` [`AnalysisView`](/CodecLab/es/analysisview/)

  La sección Análisis de calidad: donde se leen los resultados de los análisis y se comparan las codificaciones.

- `struct` [`AudioView`](/CodecLab/es/audioview/)

  La sección Experimentos de audio: cuánto pesa la pista de audio de un archivo a distintos bitrates AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/es/audiopreviewplayer/)

  Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).
