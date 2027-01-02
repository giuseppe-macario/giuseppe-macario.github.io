---
title: "PreparedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L99-L106"
---

Un trabajo listo para empezar: cómo mostrarlo al usuario y qué ejecutar.

```swift
struct PreparedJob
```

## Descripción general

Lo prepara [`JobFactory`](/CodecLab/es/jobfactory/) cuando el trabajo llega al frente de la cola. La función [`work`](/CodecLab/es/preparedjob/#work) ejecuta FFmpeg, guarda el resultado y gestiona por sí misma los errores y la cancelación; el archivo parcial, si lo hay, se elimina cuando el trabajo se cancela o se cierra la app.

## Propiedades

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

La descripción del trabajo, mostrada durante la ejecución.

### <a id="partialfileurl" href="#partialfileurl">`partialFileURL`</a>

```swift
var partialFileURL: URL? = nil
```

El archivo temporal que hay que eliminar si la app se cierra durante el trabajo.

### <a id="work" href="#work">`work`</a>

```swift
let work: @MainActor (JobContext) async -> Void
```

El trabajo que se va a ejecutar.

## Véase también

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `class` [`ActiveJob`](/CodecLab/es/activejob/)

  El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

- `struct` [`QueuedJob`](/CodecLab/es/queuedjob/)

  Un trabajo en espera en la cola: empieza cuando los anteriores han terminado.

- `struct` [`JobContext`](/CodecLab/es/jobcontext/)

  Lo que la cola pone a disposición del trabajo en ejecución: la manera de comunicar fase y progreso, el control del proceso FFmpeg (con el que la cola puede pausarlo o terminarlo) y el cronómetro, que excluye las pausas.

- `struct` [`JobProgressView`](/CodecLab/es/jobprogressview/)

  El progreso del trabajo en curso (codificación, análisis, codificación de audio, análisis de un original o preparación de una serie), con los botones para pausarlo o cancelarlo.

- `class` [`JobFactory`](/CodecLab/es/jobfactory/)

  La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.
