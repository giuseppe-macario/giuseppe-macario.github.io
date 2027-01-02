---
title: "JobQueue"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L132-L348"
---

La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

```swift
@Observable
final class JobQueue
```

## Panoramica

Codifiche e analisi impegnano molto il Mac; eseguirle in parallelo non le renderebbe più veloci e falserebbe i tempi misurati. Per questo passa da qui tutto il lavoro che decodifica o codifica un intero video: le codifiche e le analisi della qualità, l'analisi del video originale e la codifica di prova con cui «Crea serie» sceglie i bitrate.

La coda non sa che cosa fanno i lavori: quando uno arriva in testa chiede a [`JobFactory`](/CodecLab/it/jobfactory/) di prepararlo, lo esegue e passa al successivo. Si occupa di ciò che vale per tutti: pausa e ripresa, annullamento di un lavoro o di tutti, e un cronometro che esclude le pause, così i tempi di codifica restano confrontabili.

## Proprietà

### <a id="current" href="#current">`current`</a>

```swift
private(set) var current: ActiveJob?
```

Il lavoro in corso, se c'è.

### <a id="pending" href="#pending">`pending`</a>

```swift
private(set) var pending: [QueuedJob] = []
```

I lavori in attesa, in ordine.

### <a id="currentoutputurl" href="#currentoutputurl">`currentOutputURL`</a>

```swift
private(set) var currentOutputURL: URL?
```

Il file che il lavoro in corso deve produrre, se è una codifica.

### <a id="finishedcount" href="#finishedcount">`finishedCount`</a>

```swift
private(set) var finishedCount = 0
```

Lavori conclusi da quando la coda ha iniziato a lavorare: serve per mostrare "lavoro 3 di 16". Torna a zero quando non resta più nulla da fare.

### <a id="prepare" href="#prepare">`prepare`</a>

```swift
@ObservationIgnored var prepare: (QueuedJob) -> PreparedJob? = { _ in nil }
```

Prepara un lavoro arrivato in testa alla coda. Restituisce nil se non può partire (per esempio un file non raggiungibile): l'errore è già stato segnalato e si passa al successivo.

### <a id="onjobfinished" href="#onjobfinished">`onJobFinished`</a>

```swift
@ObservationIgnored var onJobFinished: () -> Void = {}
```

Chiamata alla fine di ogni lavoro, riuscito, fallito o annullato.

### <a id="partialfilejournal" href="#partialfilejournal">`partialFileJournal`</a>

```swift
@ObservationIgnored var partialFileJournal: PartialFileJournal?
```

Il registro del file parziale in scrittura, per ripulirlo al prossimo avvio se l'app si chiude in modo anomalo; `nil` nei test.

### <a id="isbusy" href="#isbusy">`isBusy`</a>

```swift
var isBusy: Bool { get }
```

Vero se c'è un lavoro in corso o in attesa: i nuovi lavori partono dopo questi.

### <a id="position" href="#position">`position`</a>

```swift
var position: (current: Int, total: Int)? { get }
```

La posizione del lavoro in corso nella coda, per esempio 3 di 16; `nil` se la coda è ferma.

### <a id="overallprogress" href="#overallprogress">`overallProgress`</a>

```swift
var overallProgress: Double? { get }
```

L'avanzamento complessivo della coda (0–1): i lavori conclusi più la parte svolta di quello in corso. Ogni lavoro conta allo stesso modo, anche se una codifica e un'analisi durano diversamente.

## Metodi

### <a id="enqueue(_:)" href="#enqueue(_:)">`enqueue(_:)`</a>

```swift
func enqueue(_ jobs: [QueuedJob])
```

Aggiunge dei lavori in fondo alla coda e avvia il primo, se la coda era ferma.

#### Parametri

- `jobs`

  I lavori, nell'ordine in cui eseguirli.

### <a id="enqueue(_:)-2" href="#enqueue(_:)-2">`enqueue(_:)`</a>

```swift
func enqueue(_ job: QueuedJob)
```

Aggiunge un lavoro in fondo alla coda e lo avvia, se la coda era ferma.

#### Parametri

- `job`

  Il lavoro.

### <a id="remove(id:)" href="#remove(id:)">`remove(id:)`</a>

```swift
func remove(id: UUID)
```

Toglie un lavoro in attesa.

#### Parametri

- `id`

  L'identificativo del lavoro in coda.

### <a id="removeall(for:)" href="#removeall(for:)">`removeAll(for:)`</a>

```swift
func removeAll(for subjectIDs: Set<UUID>)
```

Toglie tutti i lavori in attesa che riguardano gli elementi indicati. Il lavoro in corso non viene toccato.

#### Parametri

- `subjectIDs`

  Esperimenti, file della Libreria o serie.

### <a id="isrunning(_:)" href="#isrunning(_:)">`isRunning(_:)`</a>

```swift
func isRunning(_ subjectID: UUID) -> Bool
```

Vero se il lavoro in corso riguarda l'elemento.

#### Parametri

- `subjectID`

  Un esperimento, un file della Libreria o una serie.

### <a id="haspending(_:for:)" href="#haspending(_:for:)">`hasPending(_:for:)`</a>

```swift
func hasPending(
    _ kind: ActiveJob.Kind,
    for subjectID: UUID
) -> Bool
```

Vero se per l'elemento c'è un lavoro di questo tipo in corso o in coda.

#### Parametri

- `kind`

  Il tipo di lavoro.

- `subjectID`

  Un esperimento, un file della Libreria o una serie.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Mette in pausa il lavoro in corso, se lo permette.

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Riprende il lavoro in pausa.

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Annulla il lavoro in corso; poi parte il successivo.

### <a id="cancelall()" href="#cancelall()">`cancelAll()`</a>

```swift
func cancelAll()
```

Svuota la coda e poi annulla il lavoro in corso: al termine non parte nient'altro.

### <a id="stopbeforetermination()" href="#stopbeforetermination()">`stopBeforeTermination()`</a>

```swift
func stopBeforeTermination()
```

Alla chiusura dell'app FFmpeg non deve restare in esecuzione (o sospeso) da solo, e il lavoro non fa in tempo a ripulire: il file parziale va eliminato qui.

## Vedi anche

### La coda dei lavori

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

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.
