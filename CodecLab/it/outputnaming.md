---
title: "OutputNaming"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L538-L574"
---

I nomi dei file prodotti dalle serie.

```swift
enum OutputNaming
```

## Metodi di tipo

### <a id="availablefileurl(in:name:extension:reserved:)" href="#availablefileurl(in:name:extension:reserved:)">`availableFileURL(in:name:extension:reserved:)`</a>

```swift
static func availableFileURL(
    in folder: URL,
    name: String,
    extension fileExtension: String,
    reserved: Set<String>
) -> URL
```

Il primo nome libero per un file delle serie: `nome.estensione`, poi `nome_2.estensione`, `nome_3.estensione`…

Un nome è occupato se il file esiste, se una codifica lo sta scrivendo (c'è il suo file parziale) o se un lavoro in coda lo produrrà. Così rifare una serie nella stessa cartella non sovrascrive i file della serie precedente. I file parziali rimasti da un'esecuzione interrotta vengono eliminati all'avvio (vedi [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)).

#### Parametri

- `folder`

  La cartella.

- `name`

  Il nome senza estensione, per esempio `akiyo_hevc_275k_hw`.

- `fileExtension`

  L'estensione, per esempio `mp4`.

- `reserved`

  I percorsi già assegnati ad altri lavori.

#### Restituisce

Il file da produrre.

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

- `struct` [`SeriesRequest`](/CodecLab/it/seriesrequest/)

  Che cosa serve per preparare una serie quando il suo lavoro arriva in testa alla coda.

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.
