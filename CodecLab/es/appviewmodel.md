---
title: "AppViewModel"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/AppViewModel.swift#L24-L778"
---

El punto de encuentro entre la interfaz y el resto de la app.

```swift
@MainActor
@Observable
final class AppViewModel
```

## Descripción general

Las vistas leen de aquí lo que muestran y piden aquí lo que quieren hacer: añadir un archivo, crear un experimento o una serie, iniciar una codificación o un análisis, eliminar algo. [`AppViewModel`](/CodecLab/es/appviewmodel/) comprueba que la operación sea posible, la confía al componente adecuado y muestra los errores:

- [`ToolStatus`](/CodecLab/es/toolstatus/): FFmpeg, FFprobe y sus componentes;
- [`LibraryStore`](/CodecLab/es/librarystore/): los archivos originales;
- [`ExperimentRecords`](/CodecLab/es/experimentrecords/): experimentos, análisis y experimentos de audio, con sus archivos guardados;
- [`JobQueue`](/CodecLab/es/jobqueue/) y [`JobFactory`](/CodecLab/es/jobfactory/): todo el trabajo de FFmpeg, uno cada vez.

Las operaciones que ejecutan FFmpeg vienen de fuera ([`MediaServices`](/CodecLab/es/mediaservices/)), igual que la carpeta de datos: así las pruebas pueden ensayar los flujos de la app con un servicio ficticio, en una carpeta temporal.

## Inicializadores

### <a id="init(services:storagedirectory:partialfilejournal:observesapplication:)" href="#init(services:storagedirectory:partialfilejournal:observesapplication:)">`init(services:storageDirectory:partialFileJournal:observesApplication:)`</a>

```swift
init(
    services: any MediaServices = FFmpegServices(),
    storageDirectory: URL = StorageLocation.defaultDirectory,
    partialFileJournal: PartialFileJournal? = PartialFileJournal(),
    observesApplication: Bool = true
)
```

Carga los datos guardados y se prepara para gestionar la cola de trabajos.

Si un archivo de datos no se puede leer, o solo en parte, el problema se muestra al usuario (véase [`loadReport()`](/CodecLab/es/jsonstore/#loadreport%28%29)); los archivos de versiones anteriores se convierten.

#### Parámetros

- `services`

  Las operaciones que ejecutan FFmpeg y FFprobe; en las pruebas, un servicio ficticio.

- `storageDirectory`

  La carpeta de datos; en las pruebas, una carpeta temporal.

- `partialFileJournal`

  El registro de los archivos parciales, para limpiar después de una interrupción; `nil` en las pruebas.

- `observesApplication`

  Verdadero para seguir el cierre de la app y el regreso a ella.

## Propiedades

### <a id="tools" href="#tools">`tools`</a>

```swift
let tools = ToolStatus()
```

El estado de las herramientas: FFmpeg, FFprobe, codificadores por hardware, libvmaf.

### <a id="library" href="#library">`library`</a>

```swift
let library: LibraryStore
```

La Biblioteca de archivos originales.

### <a id="records" href="#records">`records`</a>

```swift
let records: ExperimentRecords
```

Experimentos, análisis y experimentos de audio.

### <a id="jobs" href="#jobs">`jobs`</a>

```swift
let jobs = JobQueue()
```

La cola de trabajos de FFmpeg, con el trabajo en curso.

### <a id="libraryitems" href="#libraryitems">`libraryItems`</a>

```swift
var libraryItems: [MediaLibraryItem] { get }
```

Los archivos de la Biblioteca, del más reciente al más antiguo.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
var experiments: [EncodingExperiment] { get }
```

Los experimentos de vídeo, del más reciente al más antiguo.

### <a id="qualityanalysisresults" href="#qualityanalysisresults">`qualityAnalysisResults`</a>

```swift
var qualityAnalysisResults: [VideoQualityAnalysisResult] { get }
```

Los análisis de calidad, del más reciente al más antiguo.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments: [AudioExperiment] { get }
```

Los experimentos de audio, del más reciente al más antiguo.

### <a id="inspecteditemid" href="#inspecteditemid">`inspectedItemID`</a>

```swift
private(set) var inspectedItemID: UUID?
```

El elemento de la Biblioteca seleccionado.

### <a id="inspectedurl" href="#inspectedurl">`inspectedURL`</a>

```swift
private(set) var inspectedURL: URL?
```

La ubicación actual del archivo seleccionado.

### <a id="probedocument" href="#probedocument">`probeDocument`</a>

```swift
private(set) var probeDocument: FFprobeDocument?
```

La información del archivo seleccionado, leída con FFprobe.

### <a id="isinspectingmedia" href="#isinspectingmedia">`isInspectingMedia`</a>

```swift
private(set) var isInspectingMedia = false
```

Verdadero mientras se lee la información de un archivo.

### <a id="sourceanalysisresult" href="#sourceanalysisresult">`sourceAnalysisResult`</a>

```swift
var sourceAnalysisResult: SourceAnalysisResult? { get }
```

El examen de los fotogramas I/P/B del archivo seleccionado, si sigue siendo válido.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement? { get }
```

La codificación de prueba del archivo seleccionado, si sigue siendo válida.

### <a id="isanalyzingsource" href="#isanalyzingsource">`isAnalyzingSource`</a>

```swift
var isAnalyzingSource: Bool { get }
```

Verdadero si el análisis del archivo seleccionado está en curso o en cola.

### <a id="sourceanalysisjob" href="#sourceanalysisjob">`sourceAnalysisJob`</a>

```swift
var sourceAnalysisJob: ActiveJob? { get }
```

El análisis del archivo seleccionado, si es el trabajo en curso.

### <a id="isestimatingcomplexity" href="#isestimatingcomplexity">`isEstimatingComplexity`</a>

```swift
var isEstimatingComplexity: Bool { get }
```

Verdadero mientras una serie elige los bitrates con la codificación de prueba.

### <a id="focusedsourceid" href="#focusedsourceid">`focusedSourceID`</a>

```swift
var focusedSourceID: UUID?
```

El archivo original elegido por última vez en Análisis de calidad o en Informe: las dos secciones lo comparten, así al pasar de una a otra se sigue en el mismo archivo.

### <a id="isfileimporterpresented" href="#isfileimporterpresented">`isFileImporterPresented`</a>

```swift
var isFileImporterPresented = false
```

Verdadero mientras está abierta la ventana para añadir un archivo a la Biblioteca: la abren el botón de la Biblioteca y el comando Archivio › Aggiungi file… (Archivo › Añadir archivo…, ⌘O).

### <a id="canaddfiles" href="#canaddfiles">`canAddFiles`</a>

```swift
var canAddFiles: Bool { get }
```

Verdadero si se puede añadir un archivo: hacen falta FFmpeg y FFprobe, y no debe haber otro en lectura.

### <a id="searchtext" href="#searchtext">`searchText`</a>

```swift
var searchText = ""
```

La frase escrita en la búsqueda: se conserva al pasar a otra sección y volver.

### <a id="searchfilter" href="#searchfilter">`searchFilter`</a>

```swift
var searchFilter: ExperimentSearchFilter?
```

El filtro obtenido de la frase; `nil` antes de la primera búsqueda o si la frase no se ha entendido.

### <a id="searchwasrewritten" href="#searchwasrewritten">`searchWasRewritten`</a>

```swift
var searchWasRewritten = false
```

Verdadero si el filtro procede de una reformulación de Apple Intelligence: en ese caso, debajo de la búsqueda se muestra el filtro escrito como frase.

### <a id="experimentsmissingsource" href="#experimentsmissingsource">`experimentsMissingSource`</a>

```swift
private(set) var experimentsMissingSource: Set<UUID> = []
```

Los experimentos cuyo archivo original ya no es accesible (eliminado, o en un disco desconectado). Los actualiza [`refreshFileAvailability()`](/CodecLab/es/appviewmodel/#refreshfileavailability%28%29).

### <a id="experimentsmissingoutput" href="#experimentsmissingoutput">`experimentsMissingOutput`</a>

```swift
private(set) var experimentsMissingOutput: Set<UUID> = []
```

Los experimentos cuyo archivo codificado ya no es accesible.

### <a id="errormessage" href="#errormessage">`errorMessage`</a>

```swift
var errorMessage: String?
```

El mensaje de error mostrado en el aviso: permanece hasta que el usuario lo cierra.

## Métodos

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async
```

Verifica FFmpeg, FFprobe y sus componentes y actualiza el estado de las herramientas.

Si faltan FFmpeg o FFprobe, el error se muestra al usuario.

### <a id="inspectmedia(at:)" href="#inspectmedia(at:)">`inspectMedia(at:)`</a>

```swift
@discardableResult
func inspectMedia(at url: URL) async -> Bool
```

Lee la información de un archivo y lo selecciona, añadiéndolo a la Biblioteca si aún no está.

Los análisis guardados del archivo se muestran solo si el archivo no ha cambiado desde entonces.

#### Parámetros

- `url`

  El archivo.

#### Devuelve

Verdadero si la información se ha leído; en caso de error, el error ya se ha mostrado.

### <a id="analyzesource()" href="#analyzesource()">`analyzeSource()`</a>

```swift
func analyzeSource()
```

Pone en cola el análisis del vídeo original seleccionado: fotogramas I/P/B y codificación de prueba.

El análisis lee todo el vídeo y ejecuta una codificación de prueba: pasa por la cola, así no ralentiza las codificaciones (falseando sus tiempos) y se puede pausar o cancelar.

### <a id="bitrateanalysis(of:streams:)" href="#bitrateanalysis(of:streams:)">`bitrateAnalysis(of:streams:)`</a>

```swift
func bitrateAnalysis(
    of url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

El análisis del bitrate (constante o variable) de las pistas de un archivo, en los primeros 60 segundos.

Es una lectura breve de los paquetes, sin decodificación: no pasa por la cola.

### <a id="openlibraryitem(_:)" href="#openlibraryitem(_:)">`openLibraryItem(_:)`</a>

```swift
func openLibraryItem(_ item: MediaLibraryItem) async throws -> Bool
```

Abre un elemento de la Biblioteca y lee su información.

#### Parámetros

- `item`

  El elemento.

#### Devuelve

Verdadero si la información se ha leído.

#### Errores

[`fileNotReachable(name:)`](/CodecLab/es/medialibraryerror/#filenotreachable%28name:%29) si el archivo ya no es accesible.

### <a id="dependents(oflibraryitem:)" href="#dependents(oflibraryitem:)">`dependents(ofLibraryItem:)`</a>

```swift
func dependents(ofLibraryItem id: UUID) -> LibraryItemDependents
```

Cuenta los experimentos y los análisis que dependen de un archivo de la Biblioteca.

### <a id="removefromlibrary(id:)" href="#removefromlibrary(id:)">`removeFromLibrary(id:)`</a>

```swift
func removeFromLibrary(id: UUID)
```

Quita un archivo de la Biblioteca junto con sus experimentos de vídeo y audio y sus análisis.

Biblioteca, experimentos, análisis y experimentos de audio se guardan juntos, o no se guarda nada. Los archivos codificados van a la Papelera; el archivo original no se toca. Si hay en curso una codificación o un análisis de un experimento del archivo, se rechaza la operación con un mensaje; el análisis del propio archivo, si está en curso, se cancela.

#### Parámetros

- `id`

  El elemento de la Biblioteca.

### <a id="probelibraryitem(_:)" href="#probelibraryitem(_:)">`probeLibraryItem(_:)`</a>

```swift
func probeLibraryItem(_ id: UUID) async -> FFprobeDocument?
```

Vuelve a leer con FFprobe la información de un archivo de la Biblioteca, para el informe.

#### Devuelve

La información, o `nil` si el archivo no es accesible o legible. No se muestra ningún error: el informe se escribe igualmente, con los datos guardados.

### <a id="filefingerprint(of:)" href="#filefingerprint(of:)">`fileFingerprint(of:)`</a>

```swift
func fileFingerprint(of id: UUID) -> FileFingerprint?
```

La huella actual de un archivo de la Biblioteca, para saber si los análisis guardados todavía lo describen.

### <a id="refreshfileavailability()" href="#refreshfileavailability()">`refreshFileAvailability()`</a>

```swift
func refreshFileAvailability()
```

Comprueba qué experimentos han perdido el archivo original o el codificado.

Se ejecuta al iniciar, al volver a la app, al abrir Experimentos de vídeo o Análisis y al final de cada trabajo. Los marcadores se resuelven sin montar discos ni mostrar ventanas: una comprobación rutinaria no debe bloquear la app por un disco de red.

### <a id="missingfilesdescription(for:)" href="#missingfilesdescription(for:)">`missingFilesDescription(for:)`</a>

```swift
func missingFilesDescription(for experimentID: UUID) -> String?
```

La descripción de los archivos que le faltan a un experimento, mostrada junto a los botones desactivados.

### <a id="createexperiment(sourceid:settings:)" href="#createexperiment(sourceid:settings:)">`createExperiment(sourceID:settings:)`</a>

```swift
func createExperiment(
    sourceID: UUID,
    settings: EncodingSettings
)
```

Crea un experimento de vídeo, listo para la codificación.

Un experimento equivalente a otro existente (mismo archivo, mismos ajustes relevantes, véase [`normalized`](/CodecLab/es/encodingsettings/#normalized)) daría el mismo resultado y no se crea.

### <a id="enqueueencoding(experimentid:outputurl:)" href="#enqueueencoding(experimentid:outputurl:)">`enqueueEncoding(experimentID:outputURL:)`</a>

```swift
@discardableResult
func enqueueEncoding(
    experimentID: UUID,
    outputURL: URL
) -> Bool
```

Pone en cola la codificación de un experimento hacia el archivo elegido.

El destino no puede ser un archivo original, el archivo de otro experimento ni el destino de otra codificación en cola: la codificación lo sustituiría.

#### Devuelve

Verdadero si la codificación se ha puesto en cola; en caso contrario se muestra el motivo.

### <a id="enqueuequalityanalysis(experimentid:)" href="#enqueuequalityanalysis(experimentid:)">`enqueueQualityAnalysis(experimentID:)`</a>

```swift
func enqueueQualityAnalysis(experimentID: UUID)
```

Pone en cola el análisis de calidad de un experimento (también detrás de una codificación suya en cola).

### <a id="createcomparisonseries(sourceid:base:outputfolder:)" href="#createcomparisonseries(sourceid:base:outputfolder:)">`createComparisonSeries(sourceID:base:outputFolder:)`</a>

```swift
func createComparisonSeries(
    sourceID: UUID,
    base: EncodingSettings,
    outputFolder: URL
)
```

Pone en cola la serie de comparación hardware / software para el códec elegido.

El trabajo de la serie ejecuta la codificación de prueba ([`ComplexityProbe`](/CodecLab/es/complexityprobe/)) que mide la dificultad del vídeo, elige los cuatro bitrates de [`ComparisonSeries`](/CodecLab/es/comparisonseries/), crea los experimentos y pone en cola las codificaciones y los análisis (véase [`JobFactory`](/CodecLab/es/jobfactory/)).

#### Parámetros

- `sourceID`

  El archivo original, en la Biblioteca.

- `base`

  Los ajustes de partida (codificador, GOP, audio, fragmento…).

- `outputFolder`

  La carpeta en la que guardar los vídeos, con nombres automáticos.

### <a id="seriesmembers(of:)" href="#seriesmembers(of:)">`seriesMembers(of:)`</a>

```swift
func seriesMembers(of id: UUID) -> [EncodingExperiment]
```

Los experimentos de la misma serie que el indicado, incluido este.

### <a id="removeexperiments(ids:)" href="#removeexperiments(ids:)">`removeExperiments(ids:)`</a>

```swift
@discardableResult
func removeExperiments(ids: Set<UUID>) -> Bool
```

Elimina experimentos de vídeo, sus análisis y sus trabajos en cola, y mueve a la Papelera los vídeos codificados.

Los experimentos y los análisis se eliminan juntos, o no se elimina nada.

#### Devuelve

Verdadero si se han eliminado; falso si uno está en proceso o si el guardado ha fallado (en este caso se muestra el error).

### <a id="latestqualityanalysis(for:)" href="#latestqualityanalysis(for:)">`latestQualityAnalysis(for:)`</a>

```swift
func latestQualityAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

El análisis más reciente de un experimento.

### <a id="framespersecond(of:)" href="#framespersecond(of:)">`framesPerSecond(of:)`</a>

```swift
func framesPerSecond(of result: VideoQualityAnalysisResult) -> Double?
```

La velocidad de fotogramas del vídeo codificado: la leída durante el análisis o, en los análisis que no la registraban, los fotogramas comparados divididos por la duración del vídeo.

### <a id="framedetails(for:)" href="#framedetails(for:)">`frameDetails(for:)`</a>

```swift
func frameDetails(for result: VideoQualityAnalysisResult) async -> FrameDetails
```

Lee los valores de cada fotograma de un análisis y el QP de su codificación, fuera del hilo principal.

### <a id="audiooutputurl(of:)" href="#audiooutputurl(of:)">`audioOutputURL(of:)`</a>

```swift
func audioOutputURL(of experimentID: UUID) -> URL?
```

La ubicación del archivo .m4a de un experimento de audio, para escucharlo.

#### Devuelve

El archivo, o `nil` si no es accesible (se muestra el error).

### <a id="audiosourceurl(of:)" href="#audiosourceurl(of:)">`audioSourceURL(of:)`</a>

```swift
func audioSourceURL(of experimentID: UUID) -> URL?
```

La ubicación del archivo original de un experimento de audio, para escucharlo.

#### Devuelve

El archivo, o `nil` si no es accesible (se muestra el error).

### <a id="frameimages(for:index:)" href="#frameimages(for:index:)">`frameImages(for:index:)`</a>

```swift
func frameImages(
    for result: VideoQualityAnalysisResult,
    index: Int
) async -> (original: Data, encoded: Data)?
```

Extrae el mismo fotograma del original y del vídeo codificado, como imágenes PNG.

Es una decodificación breve, pedida por el usuario, que espera el resultado de inmediato: no pasa por la cola.

#### Devuelve

Las dos imágenes, o `nil` si un archivo no es accesible (se muestra el error).

### <a id="removequalityanalysisresult(id:)" href="#removequalityanalysisresult(id:)">`removeQualityAnalysisResult(id:)`</a>

```swift
func removeQualityAnalysisResult(id: UUID)
```

Elimina un análisis, con sus valores por fotograma.

### <a id="createaudioseries(sourceid:clip:outputfolder:)" href="#createaudioseries(sourceid:clip:outputfolder:)">`createAudioSeries(sourceID:clip:outputFolder:)`</a>

```swift
func createAudioSeries(
    sourceID: UUID,
    clip: ClipRange?,
    outputFolder: URL
)
```

Crea una serie de audio y pone en cola sus codificaciones.

La primera pista de audio del archivo, o del fragmento, se codifica con cada codificador AAC disponible a los bitrates de [`seriesBitratesKbps`](/CodecLab/es/audioexperiment/#seriesbitrateskbps). Las combinaciones que ya existen (mismo archivo, codificador, bitrate y fragmento) no se repiten.

#### Parámetros

- `sourceID`

  El archivo original, en la Biblioteca.

- `clip`

  La parte del archivo que se va a codificar; `nil` para el archivo entero.

- `outputFolder`

  La carpeta en la que guardar los archivos .m4a, con nombres automáticos.

### <a id="removeaudioexperiments(ids:)" href="#removeaudioexperiments(ids:)">`removeAudioExperiments(ids:)`</a>

```swift
@discardableResult
func removeAudioExperiments(ids: Set<UUID>) -> Bool
```

Elimina experimentos de audio y sus trabajos en cola, y mueve a la Papelera los archivos .m4a.

#### Devuelve

Verdadero si se han eliminado; falso si uno está en proceso o si el guardado ha fallado (en este caso se muestra el error).

### <a id="dismisserror()" href="#dismisserror()">`dismissError()`</a>

```swift
func dismissError()
```

Cierra el mensaje de error.

### <a id="report(_:context:)" href="#report(_:context:)">`report(_:context:)`</a>

```swift
func report(
    _ error: Error,
    context: String? = nil
)
```

Muestra un error al usuario. Si ya hay un mensaje, el nuevo se añade al final.

#### Parámetros

- `error`

  El error.

- `context`

  Qué ha fallado, antepuesto a la descripción del error.

## Estructura <a id="libraryitemdependents" href="#libraryitemdependents">`LibraryItemDependents`</a>

```swift
struct LibraryItemDependents
```

Cuántos experimentos y análisis dependen de un archivo de la Biblioteca.

Sirve para pedir confirmación antes de quitar un archivo: quitarlo elimina también estos datos, y el mensaje dice exactamente qué desaparece.

## Propiedades de LibraryItemDependents

### <a id="libraryitemdependents/videoexperiments" href="#libraryitemdependents/videoexperiments">`videoExperiments`</a>

```swift
var videoExperiments = 0
```

El número de experimentos de vídeo.

### <a id="libraryitemdependents/audioexperiments" href="#libraryitemdependents/audioexperiments">`audioExperiments`</a>

```swift
var audioExperiments = 0
```

El número de experimentos de audio.

### <a id="libraryitemdependents/analyses" href="#libraryitemdependents/analyses">`analyses`</a>

```swift
var analyses = 0
```

El número de análisis de calidad.

### <a id="libraryitemdependents/isempty" href="#libraryitemdependents/isempty">`isEmpty`</a>

```swift
var isEmpty: Bool { get }
```

Verdadero si nada depende del archivo y se puede quitar sin pedir confirmación.

### <a id="libraryitemdependents/description" href="#libraryitemdependents/description">`description`</a>

```swift
var description: String { get }
```

La lista para el mensaje de confirmación, por ejemplo «15 experimentos de vídeo, 10 experimentos de audio y 12 análisis».

## Estructura <a id="framedetails" href="#framedetails">`FrameDetails`</a>

```swift
struct FrameDetails
```

Los valores de cada fotograma de un análisis, leídos de su archivo, y el QP por fotograma.

## Propiedades de FrameDetails

### <a id="framedetails/frames" href="#framedetails/frames">`frames`</a>

```swift
let frames: AnalysisFrameData?
```

VMAF, tamaños y tipos de los fotogramas; `nil` si falta el archivo.

### <a id="framedetails/quantization" href="#framedetails/quantization">`quantization`</a>

```swift
let quantization: [FrameQuantizationSample]
```

El QP por fotograma; vacío para VideoToolbox.

## Véase también

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `struct` [`ContentView`](/CodecLab/es/contentview/)

  La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

- `enum` [`ContentSection`](/CodecLab/es/contentsection/)

  Las secciones de la barra lateral, en el orden en que se trabaja.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).
