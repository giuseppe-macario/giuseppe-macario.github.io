---
title: "QueuedJob"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L81-L92"
---

Un lavoro in attesa nella coda: parte quando quelli prima di lui sono terminati.

```swift
struct QueuedJob: Identifiable
```

## Panoramica

Contiene solo ciò che serve a riconoscerlo (il tipo e ciò su cui lavora): il lavoro vero viene preparato al momento di partire, così usa i dati più aggiornati.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

L'identificativo del lavoro in coda.

### <a id="kind" href="#kind">`kind`</a>

```swift
let kind: ActiveJob.Kind
```

Il tipo di lavoro.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

Ciò su cui lavora (vedi [`subjectID`](/CodecLab/it/activejob/#subjectid)).

### <a id="outputurl" href="#outputurl">`outputURL`</a>

```swift
var outputURL: URL? = nil
```

Il file da produrre; solo per le codifiche.

### <a id="series" href="#series">`series`</a>

```swift
var series: SeriesRequest? = nil
```

La serie da preparare; solo per [`seriesPreparation`](/CodecLab/it/activejob/#kind/seriespreparation).

## Vedi anche

### La coda dei lavori

- `class` [`JobQueue`](/CodecLab/it/jobqueue/)

  La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

- `class` [`ActiveJob`](/CodecLab/it/activejob/)

  Il lavoro in esecuzione in questo momento: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un video originale o la preparazione di una serie.

- `struct` [`PreparedJob`](/CodecLab/it/preparedjob/)

  Un lavoro pronto a partire: come mostrarlo all'utente e che cosa eseguire.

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
