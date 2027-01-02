---
title: "ExperimentRecords"
description: "Gli esperimenti e i loro risultati, salvati in file JSON: codifiche, analisi della qualità e audio, più i valori per fotogramma (FrameDataStore)."
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ExperimentRecords.swift#L14-L481"
---

Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).

```swift
@MainActor
@Observable
final class ExperimentRecords
```

## Panoramica

Le modifiche che toccano più elenchi (eliminare esperimenti con le loro analisi, sostituire le analisi superate dopo una ricodifica) passano da [`commit(experiments:analyses:audio:libraryItems:)`](/CodecLab/it/experimentrecords/#commit%28experiments:analyses:audio:libraryitems:%29), che salva tutto o niente.

## Inizializzatori

### <a id="init(directory:library:)" href="#init(directory:library:)">`init(directory:library:)`</a>

```swift
init(
    directory: URL,
    library: LibraryStore
)
```

Crea gli elenchi, vuoti: il contenuto si legge con [`load()`](/CodecLab/it/experimentrecords/#load%28%29).

#### Parametri

- `directory`

  La cartella dei dati.

- `library`

  La Libreria, che si salva insieme agli esperimenti quando un file viene rimosso.

## Proprietà

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
private(set) var experiments: [EncodingExperiment] = []
```

Gli esperimenti video, dal più recente.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
private(set) var analyses: [VideoQualityAnalysisResult] = []
```

Le analisi qualità, dalla più recente.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
private(set) var audioExperiments: [AudioExperiment] = []
```

Gli esperimenti audio, dal più recente.

### <a id="experimentstore" href="#experimentstore">`experimentStore`</a>

```swift
let experimentStore: JSONStore<EncodingExperiment>
```

Il file degli esperimenti video.

### <a id="analysisstore" href="#analysisstore">`analysisStore`</a>

```swift
let analysisStore: JSONStore<VideoQualityAnalysisResult>
```

Il file delle analisi.

### <a id="audiostore" href="#audiostore">`audioStore`</a>

```swift
let audioStore: JSONStore<AudioExperiment>
```

Il file degli esperimenti audio.

### <a id="framedata" href="#framedata">`frameData`</a>

```swift
let frameData: FrameDataStore
```

I valori di ogni fotogramma, in file a parte.

### <a id="canrecordencodings" href="#canrecordencodings">`canRecordEncodings`</a>

```swift
var canRecordEncodings: Bool { get }
```

Vero se i risultati di una codifica video si possono salvare: esperimenti e analisi non sono in sola lettura.

Si controlla prima di avviare una codifica, perché la codifica sostituisce il file di destinazione: se poi il risultato non si potesse salvare, l'esperimento descriverebbe un file che non c'è più.

### <a id="canrecordaudioencodings" href="#canrecordaudioencodings">`canRecordAudioEncodings`</a>

```swift
var canRecordAudioEncodings: Bool { get }
```

Vero se i risultati di una codifica audio si possono salvare.

## Metodi

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> [String]
```

Legge gli elenchi salvati e converte quelli delle versioni precedenti.

Le versioni precedenti salvavano i valori di ogni fotogramma dentro gli elenchi: vengono spostati nei loro file e gli elenchi riscritti nel formato attuale, molto più piccolo.

#### Restituisce

Gli avvisi da mostrare, se qualcosa non è stato letto o convertito.

### <a id="experiment(_:)" href="#experiment(_:)">`experiment(_:)`</a>

```swift
func experiment(_ id: UUID) -> EncodingExperiment?
```

L'esperimento video con l'identificativo indicato.

### <a id="audioexperiment(_:)" href="#audioexperiment(_:)">`audioExperiment(_:)`</a>

```swift
func audioExperiment(_ id: UUID) -> AudioExperiment?
```

L'esperimento audio con l'identificativo indicato.

### <a id="latestanalysis(for:)" href="#latestanalysis(for:)">`latestAnalysis(for:)`</a>

```swift
func latestAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

L'analisi più recente di un esperimento.

### <a id="commit(experiments:analyses:audio:libraryitems:)" href="#commit(experiments:analyses:audio:libraryitems:)">`commit(experiments:analyses:audio:libraryItems:)`</a>

```swift
func commit(
    experiments newExperiments: [EncodingExperiment]? = nil,
    analyses newAnalyses: [VideoQualityAnalysisResult]? = nil,
    audio newAudio: [AudioExperiment]? = nil,
    libraryItems newLibrary: [MediaLibraryItem]? = nil
) throws
```

Salva insieme gli elenchi indicati e, solo se tutti i salvataggi riescono, li adotta.

Gli elenchi non indicati restano come sono. Se un salvataggio fallisce, quelli già fatti vengono annullati e l'errore viene rilanciato.

#### Parametri

- `newExperiments`

  Il nuovo elenco degli esperimenti video, se cambia.

- `newAnalyses`

  Il nuovo elenco delle analisi, se cambia.

- `newAudio`

  Il nuovo elenco degli esperimenti audio, se cambia.

- `newLibrary`

  Il nuovo elenco della Libreria, se cambia anche quello.

### <a id="updateexperiment(_:_:)" href="#updateexperiment(_:_:)">`updateExperiment(_:_:)`</a>

```swift
func updateExperiment(
    _ id: UUID,
    _ change: (inout EncodingExperiment) -> Void
) throws
```

Modifica un esperimento video e salva. Se l'esperimento non c'è più, non fa nulla.

### <a id="updateaudioexperiment(_:_:)" href="#updateaudioexperiment(_:_:)">`updateAudioExperiment(_:_:)`</a>

```swift
func updateAudioExperiment(
    _ id: UUID,
    _ change: (inout AudioExperiment) -> Void
) throws
```

Modifica un esperimento audio e salva. Se l'esperimento non c'è più, non fa nulla.

### <a id="addanalysis(_:)" href="#addanalysis(_:)">`addAnalysis(_:)`</a>

```swift
func addAnalysis(_ output: QualityAnalysisOutput) throws
```

Aggiunge un'analisi appena conclusa, con i suoi valori per fotogramma.

### <a id="recordencoding(_:for:)" href="#recordencoding(_:for:)">`recordEncoding(_:for:)`</a>

```swift
@discardableResult
func recordEncoding(
    _ output: EncodingServiceOutput,
    for experimentID: UUID
) throws -> Int
```

Registra una codifica riuscita: il file prodotto, le sue misure e il QP per fotogramma.

Le analisi precedenti dell'esperimento vengono eliminate nella stessa transazione: misuravano un altro file, e mostrarle come attuali sarebbe sbagliato.

#### Restituisce

Il numero di analisi eliminate.

### <a id="discardoutput(ofexperiment:)" href="#discardoutput(ofexperiment:)">`discardOutput(ofExperiment:)`</a>

```swift
func discardOutput(ofExperiment id: UUID) throws
```

Scarta ciò che l'esperimento registrava del suo file prodotto, quando quel file è stato sostituito da una nuova codifica il cui risultato non si è potuto registrare.

L'esperimento torna «Errore», senza misure, analisi né QP: mostrarli descriverebbe un file diverso. Il bookmark resta: indica lo stesso percorso, ora occupato dal file nuovo, che così non viene assegnato come destinazione ad altri esperimenti.

### <a id="discardoutput(ofaudioexperiment:)" href="#discardoutput(ofaudioexperiment:)">`discardOutput(ofAudioExperiment:)`</a>

```swift
func discardOutput(ofAudioExperiment id: UUID) throws
```

Come [`discardOutput(ofExperiment:)`](/CodecLab/it/experimentrecords/#discardoutput%28ofexperiment:%29), per un esperimento audio.

### <a id="sourceurl(ofexperiment:)" href="#sourceurl(ofexperiment:)">`sourceURL(ofExperiment:)`</a>

```swift
func sourceURL(ofExperiment id: UUID) throws -> URL
```

La posizione attuale del file originale di un esperimento video; salva il bookmark aggiornato.

### <a id="outputurl(ofexperiment:)" href="#outputurl(ofexperiment:)">`outputURL(ofExperiment:)`</a>

```swift
func outputURL(ofExperiment id: UUID) throws -> URL
```

La posizione attuale del video codificato di un esperimento; salva il bookmark aggiornato.

### <a id="outputurl(ofaudioexperiment:)" href="#outputurl(ofaudioexperiment:)">`outputURL(ofAudioExperiment:)`</a>

```swift
func outputURL(ofAudioExperiment id: UUID) throws -> URL
```

La posizione attuale del file .m4a di un esperimento audio; salva il bookmark aggiornato.

### <a id="sourceurl(ofaudioexperiment:)" href="#sourceurl(ofaudioexperiment:)">`sourceURL(ofAudioExperiment:)`</a>

```swift
func sourceURL(ofAudioExperiment id: UUID) throws -> URL
```

La posizione attuale del file originale di un esperimento audio; salva il bookmark aggiornato.

### <a id="destinationconflict(_:forexperiment:reserved:)" href="#destinationconflict(_:forexperiment:reserved:)">`destinationConflict(_:forExperiment:reserved:)`</a>

```swift
func destinationConflict(
    _ url: URL,
    forExperiment experimentID: UUID,
    reserved: [URL]
) -> String?
```

Perché un file non può essere la destinazione della codifica di un esperimento; `nil` se può.

Una codifica sostituisce il file di destinazione se esiste già: non deve mai essere un file originale della Libreria, né il file prodotto da un altro esperimento, né un file che un'altra codifica in coda sta per produrre. Gli originali degli esperimenti sono sempre file della Libreria.

#### Parametri

- `url`

  La destinazione proposta.

- `experimentID`

  L'esperimento da codificare: il suo file precedente si può sostituire.

- `reserved`

  Le destinazioni dei lavori in coda e di quello in corso, di altri esperimenti.

### <a id="isfileinuse(_:excluding:)" href="#isfileinuse(_:excluding:)">`isFileInUse(_:excluding:)`</a>

```swift
func isFileInUse(
    _ url: URL,
    excluding excludedIDs: Set<UUID>
) -> Bool
```

Vero se un file è usato da un elemento diverso da quelli indicati: un originale della Libreria o il file di un altro esperimento.

Prima di spostare nel Cestino il file di un esperimento eliminato si controlla che nessun altro lo usi, per non togliere a un altro esperimento il suo file.

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.
