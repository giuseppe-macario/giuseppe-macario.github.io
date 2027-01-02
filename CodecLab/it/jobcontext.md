---
title: "JobContext"
description: "Ciò che la coda offre al lavoro in esecuzione: come comunicare fase e avanzamento, il controllo del processo FFmpeg e un cronometro che esclude le pause."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L111-L120"
---

Ciò che la coda mette a disposizione del lavoro in esecuzione: il modo di comunicare fase e avanzamento, il controllo del processo FFmpeg (con cui la coda può metterlo in pausa o terminarlo) e il cronometro, che esclude le pause.

```swift
struct JobContext
```

## Proprietà

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

La descrizione del lavoro: il lavoro può aggiornarne fase e avanzamento.

### <a id="control" href="#control">`control`</a>

```swift
let control: FFmpegProcessControl
```

Il controllo da passare a FFmpeg, per pausa e annullamento.

### <a id="elapsedduration" href="#elapsedduration">`elapsedDuration`</a>

```swift
let elapsedDuration: () -> TimeInterval
```

Restituisce il tempo di lavoro trascorso, escluse le pause.

### <a id="onprogress" href="#onprogress">`onProgress`</a>

```swift
let onProgress: @Sendable (Double) -> Void
```

Aggiorna l'avanzamento; si può chiamare da qualsiasi thread.

## Vedi anche

### La coda dei lavori

- `class` [`JobQueue`](/CodecLab/it/jobqueue/)

  La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

- `class` [`ActiveJob`](/CodecLab/it/activejob/)

  Il lavoro in esecuzione in questo momento: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un video originale o la preparazione di una serie.

- `struct` [`QueuedJob`](/CodecLab/it/queuedjob/)

  Un lavoro in attesa nella coda: parte quando quelli prima di lui sono terminati.

- `struct` [`PreparedJob`](/CodecLab/it/preparedjob/)

  Un lavoro pronto a partire: come mostrarlo all'utente e che cosa eseguire.

- `struct` [`JobProgressView`](/CodecLab/it/jobprogressview/)

  L'avanzamento del lavoro in corso (codifica, analisi, codifica audio, analisi di un originale o preparazione di una serie), con i pulsanti per metterlo in pausa o annullarlo.

- `class` [`JobFactory`](/CodecLab/it/jobfactory/)

  La preparazione dei lavori della coda: è la funzione [`prepare`](/CodecLab/it/jobqueue/#prepare) della coda.

- `struct` [`SeriesRequest`](/CodecLab/it/seriesrequest/)

  Che cosa serve per preparare una serie quando il suo lavoro arriva in testa alla coda.

- `enum` [`OutputNaming`](/CodecLab/it/outputnaming/)

  I nomi dei file prodotti dalle serie.

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.
