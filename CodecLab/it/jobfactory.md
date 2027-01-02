---
title: "JobFactory"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L13-L533"
---

La preparazione dei lavori della coda: è la funzione [`prepare`](/CodecLab/it/jobqueue/#prepare) della coda.

```swift
@MainActor
final class JobFactory
```

## Panoramica

Ogni lavoro viene preparato quando arriva in testa alla coda, non quando viene accodato: nel frattempo, con una coda lunga, un file potrebbe essere sparito o un esperimento eliminato. Tutto il lavoro di FFmpeg che impegna il Mac passa da qui, uno alla volta, così i tempi misurati restano confrontabili e ogni lavoro si può mettere in pausa o annullare.

## Inizializzatori

### <a id="init(library:records:tools:services:queue:report:)" href="#init(library:records:tools:services:queue:report:)">`init(library:records:tools:services:queue:report:)`</a>

```swift
init(
    library: LibraryStore,
    records: ExperimentRecords,
    tools: ToolStatus,
    services: any MediaServices,
    queue: JobQueue,
    report: @escaping (Error, String?) -> Void
)
```

Crea la preparazione dei lavori, con i componenti dell'app che le servono.

#### Parametri

- `library`

  La Libreria.

- `records`

  Esperimenti, analisi ed esperimenti audio.

- `tools`

  Lo stato degli strumenti.

- `services`

  Le operazioni che eseguono FFmpeg e FFprobe.

- `queue`

  La coda, per togliere lavori e accodare quelli delle serie.

- `report`

  Come mostrare un errore all'utente.

## Metodi

### <a id="prepare(_:)" href="#prepare(_:)">`prepare(_:)`</a>

```swift
func prepare(_ next: QueuedJob) -> PreparedJob?
```

Prepara il lavoro arrivato in testa alla coda.

#### Parametri

- `next`

  Il lavoro.

#### Restituisce

Il lavoro pronto, o `nil` se non può partire (l'errore, se c'è, viene mostrato).

### <a id="reservedoutputpaths()" href="#reservedoutputpaths()">`reservedOutputPaths()`</a>

```swift
func reservedOutputPaths() -> Set<String>
```

I file che i lavori in coda devono ancora produrre: non vanno assegnati ad altre codifiche.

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

- `struct` [`JobContext`](/CodecLab/it/jobcontext/)

  Ciò che la coda mette a disposizione del lavoro in esecuzione: il modo di comunicare fase e avanzamento, il controllo del processo FFmpeg (con cui la coda può metterlo in pausa o terminarlo) e il cronometro, che esclude le pause.

- `struct` [`JobProgressView`](/CodecLab/it/jobprogressview/)

  L'avanzamento del lavoro in corso (codifica, analisi, codifica audio, analisi di un originale o preparazione di una serie), con i pulsanti per metterlo in pausa o annullarlo.

- `struct` [`SeriesRequest`](/CodecLab/it/seriesrequest/)

  Che cosa serve per preparare una serie quando il suo lavoro arriva in testa alla coda.

- `enum` [`OutputNaming`](/CodecLab/it/outputnaming/)

  I nomi dei file prodotti dalle serie.

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.
