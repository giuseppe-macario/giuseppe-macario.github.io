---
title: "ActiveJob"
description: "Il lavoro in esecuzione: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un originale o la preparazione di una serie."
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L16-L65"
---

Il lavoro in esecuzione in questo momento: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un video originale o la preparazione di una serie.

```swift
@Observable
final class ActiveJob
```

## Panoramica

Contiene ciò che serve a mostrarlo: il tipo di lavoro, la fase («Prima passata», «Analisi VMAF»…), l'avanzamento e lo stato della pausa. È osservabile in modo autonomo: quando l'avanzamento cambia (FFmpeg lo comunica circa due volte al secondo) si aggiornano solo le barre di avanzamento, non il resto della finestra.

## Inizializzatori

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

Crea la descrizione di un lavoro.

#### Parametri

- `kind`

  Il tipo di lavoro.

- `subjectID`

  L'esperimento, il file della Libreria o la serie (vedi [`subjectID`](/CodecLab/it/activejob/#subjectid)).

- `stage`

  La fase iniziale, mostrata all'utente.

- `isProgressDeterminate`

  Vero se l'avanzamento si può misurare.

- `canPause`

  Vero se il lavoro si può mettere in pausa.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id = UUID()
```

L'identificativo del lavoro.

### <a id="kind-2" href="#kind-2">`kind`</a>

```swift
let kind: Kind
```

Il tipo di lavoro.

### <a id="subjectid" href="#subjectid">`subjectID`</a>

```swift
let subjectID: UUID
```

Ciò su cui lavora: l'esperimento (video o audio) per codifiche e analisi, il file della Libreria per l'analisi dell'originale, la serie da creare per la sua preparazione.

### <a id="stage" href="#stage">`stage`</a>

```swift
var stage: String
```

La fase in corso, mostrata all'utente.

### <a id="progress" href="#progress">`progress`</a>

```swift
var progress: Double = 0
```

L'avanzamento (0–1).

### <a id="isprogressdeterminate" href="#isprogressdeterminate">`isProgressDeterminate`</a>

```swift
var isProgressDeterminate: Bool
```

Falso se l'avanzamento non si può misurare: si mostra una barra indeterminata.

### <a id="canpause" href="#canpause">`canPause`</a>

```swift
var canPause: Bool
```

Vero se il lavoro si può mettere in pausa in questo momento.

### <a id="ispaused" href="#ispaused">`isPaused`</a>

```swift
var isPaused = false
```

Vero se il lavoro è in pausa.

## Enumerazione <a id="kind" href="#kind">`Kind`</a>

```swift
enum Kind
```

I tipi di lavoro.

## Casi di Kind

### <a id="kind/encoding" href="#kind/encoding">`encoding`</a>

```swift
case encoding
```

La codifica di un esperimento video.

### <a id="kind/qualityanalysis" href="#kind/qualityanalysis">`qualityAnalysis`</a>

```swift
case qualityAnalysis
```

L'analisi qualità di un esperimento video.

### <a id="kind/audioencoding" href="#kind/audioencoding">`audioEncoding`</a>

```swift
case audioEncoding
```

La codifica di un esperimento audio.

### <a id="kind/sourceanalysis" href="#kind/sourceanalysis">`sourceAnalysis`</a>

```swift
case sourceAnalysis
```

L'analisi di un video originale della Libreria: fotogrammi I/P/B e codifica di prova.

### <a id="kind/seriespreparation" href="#kind/seriespreparation">`seriesPreparation`</a>

```swift
case seriesPreparation
```

La preparazione di una serie: codifica di prova, scelta dei bitrate e accodamento della serie.

## Vedi anche

### La coda dei lavori

- `class` [`JobQueue`](/CodecLab/it/jobqueue/)

  La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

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
