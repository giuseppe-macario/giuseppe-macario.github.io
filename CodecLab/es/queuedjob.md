---
title: "QueuedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L81-L92"
---

Un trabajo en espera en la cola: empieza cuando los anteriores han terminado.

```swift
struct QueuedJob: Identifiable
```

## Descripción general

Contiene solo lo necesario para reconocerlo (el tipo y aquello sobre lo que trabaja): el trabajo real se prepara en el momento de empezar, así usa los datos más actualizados.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

El identificador del trabajo en cola.

### <a id="kind" href="#kind">`kind`</a>

```swift
let kind: ActiveJob.Kind
```

El tipo de trabajo.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

Aquello sobre lo que trabaja (véase [`subjectID`](/CodecLab/es/activejob/#subjectid)).

### <a id="outputurl" href="#outputurl">`outputURL`</a>

```swift
var outputURL: URL? = nil
```

El archivo que se va a producir; solo para las codificaciones.

### <a id="series" href="#series">`series`</a>

```swift
var series: SeriesRequest? = nil
```

La serie que se va a preparar; solo para [`seriesPreparation`](/CodecLab/es/activejob/#kind/seriespreparation).

## Véase también

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `class` [`ActiveJob`](/CodecLab/es/activejob/)

  El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

- `struct` [`PreparedJob`](/CodecLab/es/preparedjob/)

  Un trabajo listo para empezar: cómo mostrarlo al usuario y qué ejecutar.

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
