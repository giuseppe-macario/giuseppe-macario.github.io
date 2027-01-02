---
title: "OutputNaming"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L538-L574"
---

Los nombres de los archivos producidos por las series.

```swift
enum OutputNaming
```

## Métodos de tipo

### <a id="availablefileurl(in:name:extension:reserved:)" href="#availablefileurl(in:name:extension:reserved:)">`availableFileURL(in:name:extension:reserved:)`</a>

```swift
static func availableFileURL(
    in folder: URL,
    name: String,
    extension fileExtension: String,
    reserved: Set<String>
) -> URL
```

El primer nombre libre para un archivo de las series: `nome.estensione`, luego `nome_2.estensione`, `nome_3.estensione`…

Un nombre está ocupado si el archivo existe, si una codificación lo está escribiendo (está su archivo parcial) o si un trabajo en cola lo producirá. Así, rehacer una serie en la misma carpeta no sobrescribe los archivos de la serie anterior. Los archivos parciales que quedan de una ejecución interrumpida se eliminan al iniciar (véase [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)).

#### Parámetros

- `folder`

  La carpeta.

- `name`

  El nombre sin extensión, por ejemplo `akiyo_hevc_275k_hw`.

- `fileExtension`

  La extensión, por ejemplo `mp4`.

- `reserved`

  Las rutas ya asignadas a otros trabajos.

#### Devuelve

El archivo que se va a producir.

## Véase también

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `class` [`ActiveJob`](/CodecLab/es/activejob/)

  El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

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

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.
