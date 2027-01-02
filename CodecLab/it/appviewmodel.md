---
title: "AppViewModel"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/AppViewModel.swift#L24-L778"
---

Il punto d'incontro tra l'interfaccia e il resto dell'app.

```swift
@MainActor
@Observable
final class AppViewModel
```

## Panoramica

Le viste leggono da qui ciò che mostrano e chiedono qui ciò che vogliono fare: aggiungere un file, creare un esperimento o una serie, avviare una codifica o un'analisi, eliminare qualcosa. [`AppViewModel`](/CodecLab/it/appviewmodel/) controlla che l'operazione sia possibile, la affida al componente giusto e mostra gli errori:

- [`ToolStatus`](/CodecLab/it/toolstatus/): FFmpeg, FFprobe e i loro componenti;
- [`LibraryStore`](/CodecLab/it/librarystore/): i file originali;
- [`ExperimentRecords`](/CodecLab/it/experimentrecords/): esperimenti, analisi ed esperimenti audio, con i loro salvataggi;
- [`JobQueue`](/CodecLab/it/jobqueue/) e [`JobFactory`](/CodecLab/it/jobfactory/): tutto il lavoro di FFmpeg, uno alla volta.

Le operazioni che eseguono FFmpeg arrivano da fuori ([`MediaServices`](/CodecLab/it/mediaservices/)), come la cartella dei dati: così i test possono provare i flussi dell'app con un servizio finto, in una cartella temporanea.

## Inizializzatori

### <a id="init(services:storagedirectory:partialfilejournal:observesapplication:)" href="#init(services:storagedirectory:partialfilejournal:observesapplication:)">`init(services:storageDirectory:partialFileJournal:observesApplication:)`</a>

```swift
init(
    services: any MediaServices = FFmpegServices(),
    storageDirectory: URL = StorageLocation.defaultDirectory,
    partialFileJournal: PartialFileJournal? = PartialFileJournal(),
    observesApplication: Bool = true
)
```

Carica i dati salvati e si prepara a gestire la coda dei lavori.

Se un file di dati non è leggibile, o lo è solo in parte, il problema viene mostrato all'utente (vedi [`loadReport()`](/CodecLab/it/jsonstore/#loadreport%28%29)); i file delle versioni precedenti vengono convertiti.

#### Parametri

- `services`

  Le operazioni che eseguono FFmpeg e FFprobe; nei test, un servizio finto.

- `storageDirectory`

  La cartella dei dati; nei test, una cartella temporanea.

- `partialFileJournal`

  Il registro dei file parziali, per ripulire dopo un'interruzione; `nil` nei test.

- `observesApplication`

  Vero per seguire la chiusura dell'app e il ritorno nell'app.

## Proprietà

### <a id="tools" href="#tools">`tools`</a>

```swift
let tools = ToolStatus()
```

Lo stato degli strumenti: FFmpeg, FFprobe, encoder hardware, libvmaf.

### <a id="library" href="#library">`library`</a>

```swift
let library: LibraryStore
```

La Libreria dei file originali.

### <a id="records" href="#records">`records`</a>

```swift
let records: ExperimentRecords
```

Esperimenti, analisi ed esperimenti audio.

### <a id="jobs" href="#jobs">`jobs`</a>

```swift
let jobs = JobQueue()
```

La coda dei lavori FFmpeg, con il lavoro in corso.

### <a id="libraryitems" href="#libraryitems">`libraryItems`</a>

```swift
var libraryItems: [MediaLibraryItem] { get }
```

I file della Libreria, dal più recente.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
var experiments: [EncodingExperiment] { get }
```

Gli esperimenti video, dal più recente.

### <a id="qualityanalysisresults" href="#qualityanalysisresults">`qualityAnalysisResults`</a>

```swift
var qualityAnalysisResults: [VideoQualityAnalysisResult] { get }
```

Le analisi qualità, dalla più recente.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments: [AudioExperiment] { get }
```

Gli esperimenti audio, dal più recente.

### <a id="inspecteditemid" href="#inspecteditemid">`inspectedItemID`</a>

```swift
private(set) var inspectedItemID: UUID?
```

L'elemento della Libreria selezionato.

### <a id="inspectedurl" href="#inspectedurl">`inspectedURL`</a>

```swift
private(set) var inspectedURL: URL?
```

La posizione attuale del file selezionato.

### <a id="probedocument" href="#probedocument">`probeDocument`</a>

```swift
private(set) var probeDocument: FFprobeDocument?
```

Le informazioni sul file selezionato, lette con FFprobe.

### <a id="isinspectingmedia" href="#isinspectingmedia">`isInspectingMedia`</a>

```swift
private(set) var isInspectingMedia = false
```

Vero mentre si leggono le informazioni di un file.

### <a id="sourceanalysisresult" href="#sourceanalysisresult">`sourceAnalysisResult`</a>

```swift
var sourceAnalysisResult: SourceAnalysisResult? { get }
```

La scansione dei fotogrammi I/P/B del file selezionato, se è ancora valida.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement? { get }
```

La codifica di prova del file selezionato, se è ancora valida.

### <a id="isanalyzingsource" href="#isanalyzingsource">`isAnalyzingSource`</a>

```swift
var isAnalyzingSource: Bool { get }
```

Vero se l'analisi del file selezionato è in corso o in coda.

### <a id="sourceanalysisjob" href="#sourceanalysisjob">`sourceAnalysisJob`</a>

```swift
var sourceAnalysisJob: ActiveJob? { get }
```

L'analisi del file selezionato, se è il lavoro in corso.

### <a id="isestimatingcomplexity" href="#isestimatingcomplexity">`isEstimatingComplexity`</a>

```swift
var isEstimatingComplexity: Bool { get }
```

Vero mentre una serie sceglie i bitrate con la codifica di prova.

### <a id="focusedsourceid" href="#focusedsourceid">`focusedSourceID`</a>

```swift
var focusedSourceID: UUID?
```

Il file originale scelto per ultimo in Analisi qualità o in Relazione: le due sezioni lo condividono, così passando dall'una all'altra si resta sullo stesso file.

### <a id="isfileimporterpresented" href="#isfileimporterpresented">`isFileImporterPresented`</a>

```swift
var isFileImporterPresented = false
```

Vero mentre è aperta la finestra per aggiungere un file alla Libreria: la aprono il pulsante della Libreria e il comando Archivio › Aggiungi file… (⌘O).

### <a id="canaddfiles" href="#canaddfiles">`canAddFiles`</a>

```swift
var canAddFiles: Bool { get }
```

Vero se si può aggiungere un file: servono FFmpeg e FFprobe, e non deve esserne in lettura un altro.

### <a id="searchtext" href="#searchtext">`searchText`</a>

```swift
var searchText = ""
```

La frase scritta nella ricerca: resta quando si passa a un'altra sezione e si torna.

### <a id="searchfilter" href="#searchfilter">`searchFilter`</a>

```swift
var searchFilter: ExperimentSearchFilter?
```

Il filtro ricavato dalla frase; `nil` prima della prima ricerca o se la frase non è stata capita.

### <a id="searchwasrewritten" href="#searchwasrewritten">`searchWasRewritten`</a>

```swift
var searchWasRewritten = false
```

Vero se il filtro viene da una riformulazione di Apple Intelligence: allora sotto la ricerca si mostra il filtro scritto come frase.

### <a id="experimentsmissingsource" href="#experimentsmissingsource">`experimentsMissingSource`</a>

```swift
private(set) var experimentsMissingSource: Set<UUID> = []
```

Gli esperimenti il cui file originale non è più raggiungibile (cancellato, o su un disco scollegato). Aggiornati da [`refreshFileAvailability()`](/CodecLab/it/appviewmodel/#refreshfileavailability%28%29).

### <a id="experimentsmissingoutput" href="#experimentsmissingoutput">`experimentsMissingOutput`</a>

```swift
private(set) var experimentsMissingOutput: Set<UUID> = []
```

Gli esperimenti il cui file codificato non è più raggiungibile.

### <a id="errormessage" href="#errormessage">`errorMessage`</a>

```swift
var errorMessage: String?
```

Il messaggio di errore mostrato nell'avviso: resta finché l'utente non lo chiude.

## Metodi

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async
```

Verifica FFmpeg, FFprobe e i loro componenti e aggiorna lo stato degli strumenti.

Se FFmpeg o FFprobe mancano, l'errore viene mostrato all'utente.

### <a id="inspectmedia(at:)" href="#inspectmedia(at:)">`inspectMedia(at:)`</a>

```swift
@discardableResult
func inspectMedia(at url: URL) async -> Bool
```

Legge le informazioni di un file e lo seleziona, aggiungendolo alla Libreria se non c'è già.

Le analisi salvate del file si mostrano solo se il file non è cambiato da allora.

#### Parametri

- `url`

  Il file.

#### Restituisce

Vero se le informazioni sono state lette; in caso di errore, l'errore è già stato mostrato.

### <a id="analyzesource()" href="#analyzesource()">`analyzeSource()`</a>

```swift
func analyzeSource()
```

Mette in coda l'analisi del video originale selezionato: fotogrammi I/P/B e codifica di prova.

L'analisi legge tutto il video ed esegue una codifica di prova: passa dalla coda, così non rallenta le codifiche (falsandone i tempi) e si può mettere in pausa o annullare.

### <a id="bitrateanalysis(of:streams:)" href="#bitrateanalysis(of:streams:)">`bitrateAnalysis(of:streams:)`</a>

```swift
func bitrateAnalysis(
    of url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

L'analisi del bitrate (costante o variabile) delle tracce di un file, sui primi 60 secondi.

È una lettura breve dei pacchetti, senza decodifica: non passa dalla coda.

### <a id="openlibraryitem(_:)" href="#openlibraryitem(_:)">`openLibraryItem(_:)`</a>

```swift
func openLibraryItem(_ item: MediaLibraryItem) async throws -> Bool
```

Apre un elemento della Libreria e ne legge le informazioni.

#### Parametri

- `item`

  L'elemento.

#### Restituisce

Vero se le informazioni sono state lette.

#### Errori

[`fileNotReachable(name:)`](/CodecLab/it/medialibraryerror/#filenotreachable%28name:%29) se il file non è più raggiungibile.

### <a id="dependents(oflibraryitem:)" href="#dependents(oflibraryitem:)">`dependents(ofLibraryItem:)`</a>

```swift
func dependents(ofLibraryItem id: UUID) -> LibraryItemDependents
```

Conta gli esperimenti e le analisi che dipendono da un file della Libreria.

### <a id="removefromlibrary(id:)" href="#removefromlibrary(id:)">`removeFromLibrary(id:)`</a>

```swift
func removeFromLibrary(id: UUID)
```

Rimuove un file dalla Libreria insieme ai suoi esperimenti video e audio e alle loro analisi.

Libreria, esperimenti, analisi ed esperimenti audio vengono salvati insieme, o per niente. I file codificati vanno nel Cestino; il file originale non viene toccato. Se una codifica o un'analisi di un esperimento del file è in corso, la rimozione viene rifiutata con un messaggio; l'analisi del file stesso, se è in corso, viene annullata.

#### Parametri

- `id`

  L'elemento della Libreria.

### <a id="probelibraryitem(_:)" href="#probelibraryitem(_:)">`probeLibraryItem(_:)`</a>

```swift
func probeLibraryItem(_ id: UUID) async -> FFprobeDocument?
```

Rilegge con FFprobe le informazioni di un file della Libreria, per la relazione.

#### Restituisce

Le informazioni, o `nil` se il file non è raggiungibile o leggibile. Nessun errore viene mostrato: la relazione si scrive comunque, con i dati salvati.

### <a id="filefingerprint(of:)" href="#filefingerprint(of:)">`fileFingerprint(of:)`</a>

```swift
func fileFingerprint(of id: UUID) -> FileFingerprint?
```

L'impronta attuale di un file della Libreria, per sapere se le analisi salvate lo descrivono ancora.

### <a id="refreshfileavailability()" href="#refreshfileavailability()">`refreshFileAvailability()`</a>

```swift
func refreshFileAvailability()
```

Controlla quali esperimenti hanno perso il file originale o quello codificato.

Si esegue all'avvio, al ritorno nell'app, aprendo Esperimenti video o Analisi e alla fine di ogni lavoro. I bookmark si risolvono senza montare dischi né mostrare finestre: un controllo di routine non deve bloccare l'app su un disco di rete.

### <a id="missingfilesdescription(for:)" href="#missingfilesdescription(for:)">`missingFilesDescription(for:)`</a>

```swift
func missingFilesDescription(for experimentID: UUID) -> String?
```

La descrizione dei file mancanti di un esperimento, mostrata accanto ai pulsanti disattivati.

### <a id="createexperiment(sourceid:settings:)" href="#createexperiment(sourceid:settings:)">`createExperiment(sourceID:settings:)`</a>

```swift
func createExperiment(
    sourceID: UUID,
    settings: EncodingSettings
)
```

Crea un esperimento video, pronto per la codifica.

Un esperimento equivalente a uno esistente (stesso file, stesse impostazioni che contano, vedi [`normalized`](/CodecLab/it/encodingsettings/#normalized)) darebbe lo stesso risultato e non viene creato.

### <a id="enqueueencoding(experimentid:outputurl:)" href="#enqueueencoding(experimentid:outputurl:)">`enqueueEncoding(experimentID:outputURL:)`</a>

```swift
@discardableResult
func enqueueEncoding(
    experimentID: UUID,
    outputURL: URL
) -> Bool
```

Mette in coda la codifica di un esperimento verso il file scelto.

La destinazione non può essere un file originale, il file di un altro esperimento o la destinazione di un'altra codifica in coda: la codifica lo sostituirebbe.

#### Restituisce

Vero se la codifica è stata accodata; altrimenti il motivo viene mostrato.

### <a id="enqueuequalityanalysis(experimentid:)" href="#enqueuequalityanalysis(experimentid:)">`enqueueQualityAnalysis(experimentID:)`</a>

```swift
func enqueueQualityAnalysis(experimentID: UUID)
```

Mette in coda l'analisi qualità di un esperimento (anche dietro una sua codifica in coda).

### <a id="createcomparisonseries(sourceid:base:outputfolder:)" href="#createcomparisonseries(sourceid:base:outputfolder:)">`createComparisonSeries(sourceID:base:outputFolder:)`</a>

```swift
func createComparisonSeries(
    sourceID: UUID,
    base: EncodingSettings,
    outputFolder: URL
)
```

Mette in coda la serie di confronto hardware / software per il codec scelto.

Il lavoro della serie esegue la codifica di prova ([`ComplexityProbe`](/CodecLab/it/complexityprobe/)) che misura la difficoltà del video, sceglie i quattro bitrate di [`ComparisonSeries`](/CodecLab/it/comparisonseries/), crea gli esperimenti e accoda codifiche e analisi (vedi [`JobFactory`](/CodecLab/it/jobfactory/)).

#### Parametri

- `sourceID`

  Il file originale, nella Libreria.

- `base`

  Le impostazioni di partenza (encoder, GOP, audio, spezzone…).

- `outputFolder`

  La cartella in cui salvare i video, con nomi automatici.

### <a id="seriesmembers(of:)" href="#seriesmembers(of:)">`seriesMembers(of:)`</a>

```swift
func seriesMembers(of id: UUID) -> [EncodingExperiment]
```

Gli esperimenti della stessa serie di quello indicato, compreso lui.

### <a id="removeexperiments(ids:)" href="#removeexperiments(ids:)">`removeExperiments(ids:)`</a>

```swift
@discardableResult
func removeExperiments(ids: Set<UUID>) -> Bool
```

Elimina degli esperimenti video, le loro analisi e i loro lavori in coda, e sposta nel Cestino i video codificati.

Esperimenti e analisi vengono eliminati insieme, o per niente.

#### Restituisce

Vero se sono stati eliminati; falso se uno è in lavorazione o se il salvataggio non è riuscito (in questo caso l'errore viene mostrato).

### <a id="latestqualityanalysis(for:)" href="#latestqualityanalysis(for:)">`latestQualityAnalysis(for:)`</a>

```swift
func latestQualityAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

L'analisi più recente di un esperimento.

### <a id="framespersecond(of:)" href="#framespersecond(of:)">`framesPerSecond(of:)`</a>

```swift
func framesPerSecond(of result: VideoQualityAnalysisResult) -> Double?
```

Il frame rate del video codificato: quello letto durante l'analisi o, nelle analisi che non lo registravano, i fotogrammi confrontati divisi per la durata del video.

### <a id="framedetails(for:)" href="#framedetails(for:)">`frameDetails(for:)`</a>

```swift
func frameDetails(for result: VideoQualityAnalysisResult) async -> FrameDetails
```

Legge i valori di ogni fotogramma di un'analisi e il QP della sua codifica, fuori dal thread principale.

### <a id="audiooutputurl(of:)" href="#audiooutputurl(of:)">`audioOutputURL(of:)`</a>

```swift
func audioOutputURL(of experimentID: UUID) -> URL?
```

La posizione del file .m4a di un esperimento audio, per ascoltarlo.

#### Restituisce

Il file, o `nil` se non è raggiungibile (l'errore viene mostrato).

### <a id="audiosourceurl(of:)" href="#audiosourceurl(of:)">`audioSourceURL(of:)`</a>

```swift
func audioSourceURL(of experimentID: UUID) -> URL?
```

La posizione del file originale di un esperimento audio, per ascoltarlo.

#### Restituisce

Il file, o `nil` se non è raggiungibile (l'errore viene mostrato).

### <a id="frameimages(for:index:)" href="#frameimages(for:index:)">`frameImages(for:index:)`</a>

```swift
func frameImages(
    for result: VideoQualityAnalysisResult,
    index: Int
) async -> (original: Data, encoded: Data)?
```

Estrae lo stesso fotogramma dall'originale e dal video codificato, come immagini PNG.

È una decodifica breve, chiesta dall'utente e attesa subito: non passa dalla coda.

#### Restituisce

Le due immagini, o `nil` se un file non è raggiungibile (l'errore viene mostrato).

### <a id="removequalityanalysisresult(id:)" href="#removequalityanalysisresult(id:)">`removeQualityAnalysisResult(id:)`</a>

```swift
func removeQualityAnalysisResult(id: UUID)
```

Elimina un'analisi, con i suoi valori per fotogramma.

### <a id="createaudioseries(sourceid:clip:outputfolder:)" href="#createaudioseries(sourceid:clip:outputfolder:)">`createAudioSeries(sourceID:clip:outputFolder:)`</a>

```swift
func createAudioSeries(
    sourceID: UUID,
    clip: ClipRange?,
    outputFolder: URL
)
```

Crea una serie audio e ne mette in coda le codifiche.

La prima traccia audio del file, o dello spezzone, viene codificata con ogni encoder AAC disponibile ai bitrate di [`seriesBitratesKbps`](/CodecLab/it/audioexperiment/#seriesbitrateskbps). Le combinazioni che esistono già (stesso file, encoder, bitrate e spezzone) non vengono ripetute.

#### Parametri

- `sourceID`

  Il file originale, nella Libreria.

- `clip`

  La parte del file da codificare; `nil` per il file intero.

- `outputFolder`

  La cartella in cui salvare i file .m4a, con nomi automatici.

### <a id="removeaudioexperiments(ids:)" href="#removeaudioexperiments(ids:)">`removeAudioExperiments(ids:)`</a>

```swift
@discardableResult
func removeAudioExperiments(ids: Set<UUID>) -> Bool
```

Elimina degli esperimenti audio e i loro lavori in coda, e sposta nel Cestino i file .m4a.

#### Restituisce

Vero se sono stati eliminati; falso se uno è in lavorazione o se il salvataggio non è riuscito (in questo caso l'errore viene mostrato).

### <a id="dismisserror()" href="#dismisserror()">`dismissError()`</a>

```swift
func dismissError()
```

Chiude il messaggio di errore.

### <a id="report(_:context:)" href="#report(_:context:)">`report(_:context:)`</a>

```swift
func report(
    _ error: Error,
    context: String? = nil
)
```

Mostra un errore all'utente. Se c'è già un messaggio, il nuovo viene aggiunto in coda.

#### Parametri

- `error`

  L'errore.

- `context`

  Che cosa non è riuscito, messo prima della descrizione dell'errore.

## Struttura <a id="libraryitemdependents" href="#libraryitemdependents">`LibraryItemDependents`</a>

```swift
struct LibraryItemDependents
```

Quanti esperimenti e analisi dipendono da un file della Libreria.

Serve a chiedere conferma prima di rimuovere un file: rimuoverlo elimina anche questi dati, e il messaggio dice esattamente che cosa sparisce.

## Proprietà di LibraryItemDependents

### <a id="libraryitemdependents/videoexperiments" href="#libraryitemdependents/videoexperiments">`videoExperiments`</a>

```swift
var videoExperiments = 0
```

Il numero di esperimenti video.

### <a id="libraryitemdependents/audioexperiments" href="#libraryitemdependents/audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments = 0
```

Il numero di esperimenti audio.

### <a id="libraryitemdependents/analyses" href="#libraryitemdependents/analyses">`analyses`</a>

```swift
var analyses = 0
```

Il numero di analisi qualità.

### <a id="libraryitemdependents/isempty" href="#libraryitemdependents/isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

Vero se dal file non dipende nulla e lo si può rimuovere senza chiedere conferma.

### <a id="libraryitemdependents/description" href="#libraryitemdependents/description">`description`</a>

```swift
var description: String { get }
```

L'elenco per il messaggio di conferma, per esempio "15 esperimenti video, 10 esperimenti audio e 12 analisi".

## Struttura <a id="framedetails" href="#framedetails">`FrameDetails`</a>

```swift
struct FrameDetails
```

I valori di ogni fotogramma di un'analisi, letti dal loro file, e il QP per fotogramma.

## Proprietà di FrameDetails

### <a id="framedetails/frames" href="#framedetails/frames">`frames`</a>

```swift
let frames: AnalysisFrameData?
```

VMAF, dimensioni e tipi dei fotogrammi; `nil` se il file manca.

### <a id="framedetails/quantization" href="#framedetails/quantization">`quantization`</a>

```swift
let quantization: [FrameQuantizationSample]
```

Il QP per fotogramma; vuoto per VideoToolbox.

## Vedi anche

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).
