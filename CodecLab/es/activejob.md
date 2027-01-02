---
title: "ActiveJob"
description: "El trabajo en ejecución: una codificación, un análisis de calidad, una codificación de audio, el análisis de un original o la preparación de una serie."
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L16-L65"
---

El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

```swift
@Observable
final class ActiveJob
```

## Descripción general

Contiene lo necesario para mostrarlo: el tipo de trabajo, la fase («Primera pasada», «Análisis VMAF»…), el progreso y el estado de la pausa. Es observable de forma autónoma: cuando el progreso cambia (FFmpeg lo comunica unas dos veces por segundo) se actualizan solo las barras de progreso, no el resto de la ventana.

## Inicializadores

### <a id="init(kind:subjectid:stage:isprogressdeterminate:canpause:)" href="#init(kind:subjectid:stage:isprogressdeterminate:canpause:)">`init(kind:subjectID:stage:isProgressDeterminate:canPause:)`</a>

```swift
init(
    kind: Kind,
    subjectID: UUID,
    stage: String,
    isProgressDeterminate: Bool,
    canPause: Bool
)
```

Crea la descripción de un trabajo.

#### Parámetros

- `kind`

  El tipo de trabajo.

- `subjectID`

  El experimento, el archivo de la Biblioteca o la serie (véase [`subjectID`](/CodecLab/es/activejob/#subjectid)).

- `stage`

  La fase inicial, mostrada al usuario.

- `isProgressDeterminate`

  Verdadero si el progreso se puede medir.

- `canPause`

  Verdadero si el trabajo se puede pausar.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

El identificador del trabajo.

### <a id="kind-2" href="#kind-2">`kind`</a>

```swift
let kind: Kind
```

El tipo de trabajo.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

Aquello sobre lo que trabaja: el experimento (de vídeo o audio) para codificaciones y análisis, el archivo de la Biblioteca para el análisis del original, la serie que se va a crear para su preparación.

### <a id="stage" href="#stage">`stage`</a>

```swift
var stage: String
```

La fase en curso, mostrada al usuario.

### <a id="progress" href="#progress">`progress`</a>

```swift
var progress: Double = 0
```

El progreso (0–1).

### <a id="isprogressdeterminate" href="#isprogressdeterminate">`isProgressDeterminate`</a>

```swift
var isProgressDeterminate: Bool
```

Falso si el progreso no se puede medir: se muestra una barra indeterminada.

### <a id="canpause" href="#canpause">`canPause`</a>

```swift
var canPause: Bool
```

Verdadero si el trabajo se puede pausar en este momento.

### <a id="ispaused" href="#ispaused">`isPaused`</a>

```swift
var isPaused = false
```

Verdadero si el trabajo está en pausa.

## Enumeración <a id="kind" href="#kind">`Kind`</a>

```swift
enum Kind
```

Los tipos de trabajo.

## Casos de Kind

### <a id="kind/encoding" href="#kind/encoding">`encoding`</a>

```swift
case encoding
```

La codificación de un experimento de vídeo.

### <a id="kind/qualityanalysis" href="#kind/qualityanalysis">`qualityAnalysis`</a>

```swift
case qualityAnalysis
```

El análisis de calidad de un experimento de vídeo.

### <a id="kind/audioencoding" href="#kind/audioencoding">`audioEncoding`</a>

```swift
case audioEncoding
```

La codificación de un experimento de audio.

### <a id="kind/sourceanalysis" href="#kind/sourceanalysis">`sourceAnalysis`</a>

```swift
case sourceAnalysis
```

El análisis de un vídeo original de la Biblioteca: fotogramas I/P/B y codificación de prueba.

### <a id="kind/seriespreparation" href="#kind/seriespreparation">`seriesPreparation`</a>

```swift
case seriesPreparation
```

La preparación de una serie: codificación de prueba, elección de los bitrates y puesta en cola de la serie.

## Véase también

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `struct` [`QueuedJob`](/CodecLab/es/queuedjob/)

  Un trabajo en espera en la cola: empieza cuando los anteriores han terminado.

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
