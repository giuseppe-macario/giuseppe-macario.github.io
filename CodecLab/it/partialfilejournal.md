---
title: "PartialFileJournal"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L402-L446"
---

Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.

```swift
struct PartialFileJournal
```

## Panoramica

Se l'app si chiude normalmente, la coda elimina il file parziale da sé. Se invece termina in modo anomalo (un crash, un arresto forzato), il file nascosto `.nome.mp4.partial` resterebbe nella cartella dell'utente: al prossimo avvio [`removeLeftover()`](/CodecLab/it/partialfilejournal/#removeleftover%28%29) lo trova qui e lo elimina.

## Inizializzatori

### <a id="init(defaults:)" href="#init(defaults:)">`init(defaults:)`</a>

```swift
init(defaults: UserDefaults = .standard)
```

Crea il registro.

#### Parametri

- `defaults`

  Le preferenze in cui annotarlo; nei test, un archivio a parte.

## Metodi

### <a id="record(_:)" href="#record(_:)">`record(_:)`</a>

```swift
func record(_ url: URL?)
```

Annota il file parziale del lavoro che parte (o niente, se il lavoro non ne ha).

### <a id="clear()" href="#clear()">`clear()`</a>

```swift
func clear()
```

Cancella l'annotazione: il lavoro è finito e il file parziale è stato gestito.

### <a id="removeleftover()" href="#removeleftover()">`removeLeftover()`</a>

```swift
@discardableResult
func removeLeftover() -> URL?
```

Elimina il file parziale rimasto da un'esecuzione interrotta, se c'è, e cancella l'annotazione.

#### Restituisce

Il file eliminato, se c'era.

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

- `enum` [`OutputNaming`](/CodecLab/it/outputnaming/)

  I nomi dei file prodotti dalle serie.
