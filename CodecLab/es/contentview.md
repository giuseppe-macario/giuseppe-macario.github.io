---
title: "ContentView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L73-L247"
---

La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

```swift
struct ContentView: View
```

## Descripción general

Además de mostrar las secciones, la ventana se ocupa de lo que vale para todas:

- un aviso en la parte superior si faltan FFmpeg, FFprobe o libvmaf, con el enlace a Sistema;
- la ventana para añadir un archivo a la Biblioteca;
- los mensajes de error;
- el indicador de la cola de trabajos en la barra de herramientas.

Gestiona también los enlaces entre las secciones, por ejemplo «Vedi analisi» (Ver análisis) desde un experimento o «Vedi la relazione su questo file» (Ver el informe sobre este archivo) desde un análisis.

## Propiedades

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Véase también

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `enum` [`ContentSection`](/CodecLab/es/contentsection/)

  Las secciones de la barra lateral, en el orden en que se trabaja.

- `class` [`AppViewModel`](/CodecLab/es/appviewmodel/)

  El punto de encuentro entre la interfaz y el resto de la app.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).
