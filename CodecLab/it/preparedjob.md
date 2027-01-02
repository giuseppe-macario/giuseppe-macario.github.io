---
title: "PreparedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L99-L106"
---

Un lavoro pronto a partire: come mostrarlo all'utente e che cosa eseguire.

```swift
struct PreparedJob
```

## Panoramica

Lo prepara [`JobFactory`](/CodecLab/it/jobfactory/) quando il lavoro arriva in testa alla coda. La funzione [`work`](/CodecLab/it/preparedjob/#work) esegue FFmpeg, salva il risultato e gestisce da sé errori e annullamento; il file parziale, se c'è, viene eliminato quando il lavoro viene annullato o l'app viene chiusa.

## Proprietà

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

La descrizione del lavoro, mostrata durante l'esecuzione.

### <a id="partialfileurl" href="#partialfileurl">`partialFileURL`</a>

```swift
var partialFileURL: URL? = nil
```

Il file temporaneo da eliminare se l'app si chiude durante il lavoro.

### <a id="work" href="#work">`work`</a>

```swift
let work: @MainActor (JobContext) async -> Void
```

Il lavoro da eseguire.

## Vedi anche

### La coda dei lavori

- `class` [`JobQueue`](/CodecLab/it/jobqueue/)

  La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

- `class` [`ActiveJob`](/CodecLab/it/activejob/)

  Il lavoro in esecuzione in questo momento: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un video originale o la preparazione di una serie.

- `struct` [`QueuedJob`](/CodecLab/it/queuedjob/)

  Un lavoro in attesa nella coda: parte quando quelli prima di lui sono terminati.

- `struct` [`JobContext`](/CodecLab/it/jobcontext/)

  Ciò che la coda mette a disposizione del lavoro in esecuzione: il modo di comunicare fase e avanzamento, il controllo del processo FFmpeg (con cui la coda può metterlo in pausa o terminarlo) e il cronometro, che esclude le pause.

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
