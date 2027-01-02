---
title: "SeriesRequest"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L68-L75"
---

Che cosa serve per preparare una serie quando il suo lavoro arriva in testa alla coda.

```swift
struct SeriesRequest: Equatable
```

## Proprietà

### <a id="sourceid" href="#sourceid">`sourceID`</a>

```swift
let sourceID: UUID
```

Il file originale, nella Libreria.

### <a id="base" href="#base">`base`</a>

```swift
let base: EncodingSettings
```

Le impostazioni di partenza (codec, profilo, GOP, audio, spezzone…), copiate al clic.

### <a id="outputfolder" href="#outputfolder">`outputFolder`</a>

```swift
let outputFolder: URL
```

La cartella in cui salvare i video, con nomi automatici.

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

- `class` [`JobFactory`](/CodecLab/it/jobfactory/)

  La preparazione dei lavori della coda: è la funzione [`prepare`](/CodecLab/it/jobqueue/#prepare) della coda.

- `enum` [`OutputNaming`](/CodecLab/it/outputnaming/)

  I nomi dei file prodotti dalle serie.

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.
