---
title: "ExperimentRecords"
description: "Los experimentos y sus resultados, guardados en archivos JSON: codificaciones, análisis de calidad y audio, más los valores por fotograma (FrameDataStore)."
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ExperimentRecords.swift#L14-L481"
---

Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).

```swift
@MainActor
@Observable
final class ExperimentRecords
```

## Descripción general

Los cambios que afectan a varias listas (eliminar experimentos con sus análisis, sustituir los análisis superados tras una recodificación) pasan por [`commit(experiments:analyses:audio:libraryItems:)`](/CodecLab/es/experimentrecords/#commit%28experiments:analyses:audio:libraryitems:%29), que guarda todo o nada.

## Inicializadores

### <a id="init(directory:library:)" href="#init(directory:library:)">`init(directory:library:)`</a>

```swift
init(
    directory: URL,
    library: LibraryStore
)
```

Crea las listas, vacías: el contenido se lee con [`load()`](/CodecLab/es/experimentrecords/#load%28%29).

#### Parámetros

- `directory`

  La carpeta de datos.

- `library`

  La Biblioteca, que se guarda junto con los experimentos cuando se quita un archivo.

## Propiedades

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
private(set) var experiments: [EncodingExperiment] = []
```

Los experimentos de vídeo, del más reciente al más antiguo.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
private(set) var analyses: [VideoQualityAnalysisResult] = []
```

Los análisis de calidad, del más reciente al más antiguo.

### <a id="audioexperiments" href="#audioexperiments">`audioExperiments`</a>

```swift
private(set) var audioExperiments: [AudioExperiment] = []
```

Los experimentos de audio, del más reciente al más antiguo.

### <a id="experimentstore" href="#experimentstore">`experimentStore`</a>

```swift
let experimentStore: JSONStore<EncodingExperiment>
```

El archivo de los experimentos de vídeo.

### <a id="analysisstore" href="#analysisstore">`analysisStore`</a>

```swift
let analysisStore: JSONStore<VideoQualityAnalysisResult>
```

El archivo de los análisis.

### <a id="audiostore" href="#audiostore">`audioStore`</a>

```swift
let audioStore: JSONStore<AudioExperiment>
```

El archivo de los experimentos de audio.

### <a id="framedata" href="#framedata">`frameData`</a>

```swift
let frameData: FrameDataStore
```

Los valores de cada fotograma, en archivos aparte.

### <a id="canrecordencodings" href="#canrecordencodings">`canRecordEncodings`</a>

```swift
var canRecordEncodings: Bool { get }
```

Verdadero si los resultados de una codificación de vídeo se pueden guardar: los experimentos y los análisis no están en solo lectura.

Se comprueba antes de iniciar una codificación, porque la codificación sustituye el archivo de destino: si luego el resultado no se pudiera guardar, el experimento describiría un archivo que ya no existe.

### <a id="canrecordaudioencodings" href="#canrecordaudioencodings">`canRecordAudioEncodings`</a>

```swift
var canRecordAudioEncodings: Bool { get }
```

Verdadero si los resultados de una codificación de audio se pueden guardar.

## Métodos

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> [String]
```

Lee las listas guardadas y convierte las de versiones anteriores.

Las versiones anteriores guardaban los valores de cada fotograma dentro de las listas: se trasladan a sus propios archivos y las listas se reescriben en el formato actual, mucho más pequeño.

#### Devuelve

Los avisos que hay que mostrar, si algo no se ha leído o convertido.

### <a id="experiment(_:)" href="#experiment(_:)">`experiment(_:)`</a>

```swift
func experiment(_ id: UUID) -> EncodingExperiment?
```

El experimento de vídeo con el identificador indicado.

### <a id="audioexperiment(_:)" href="#audioexperiment(_:)">`audioExperiment(_:)`</a>

```swift
func audioExperiment(_ id: UUID) -> AudioExperiment?
```

El experimento de audio con el identificador indicado.

### <a id="latestanalysis(for:)" href="#latestanalysis(for:)">`latestAnalysis(for:)`</a>

```swift
func latestAnalysis(for experimentID: UUID) -> VideoQualityAnalysisResult?
```

El análisis más reciente de un experimento.

### <a id="commit(experiments:analyses:audio:libraryitems:)" href="#commit(experiments:analyses:audio:libraryitems:)">`commit(experiments:analyses:audio:libraryItems:)`</a>

```swift
func commit(
    experiments newExperiments: [EncodingExperiment]? = nil,
    analyses newAnalyses: [VideoQualityAnalysisResult]? = nil,
    audio newAudio: [AudioExperiment]? = nil,
    libraryItems newLibrary: [MediaLibraryItem]? = nil
) throws
```

Guarda juntas las listas indicadas y las adopta solo si todos los guardados tienen éxito.

Las listas no indicadas quedan como están. Si un guardado falla, los ya hechos se deshacen y el error se relanza.

#### Parámetros

- `newExperiments`

  La nueva lista de los experimentos de vídeo, si cambia.

- `newAnalyses`

  La nueva lista de los análisis, si cambia.

- `newAudio`

  La nueva lista de los experimentos de audio, si cambia.

- `newLibrary`

  La nueva lista de la Biblioteca, si también cambia.

### <a id="updateexperiment(_:_:)" href="#updateexperiment(_:_:)">`updateExperiment(_:_:)`</a>

```swift
func updateExperiment(
    _ id: UUID,
    _ change: (inout EncodingExperiment) -> Void
) throws
```

Modifica un experimento de vídeo y guarda. Si el experimento ya no existe, no hace nada.

### <a id="updateaudioexperiment(_:_:)" href="#updateaudioexperiment(_:_:)">`updateAudioExperiment(_:_:)`</a>

```swift
func updateAudioExperiment(
    _ id: UUID,
    _ change: (inout AudioExperiment) -> Void
) throws
```

Modifica un experimento de audio y guarda. Si el experimento ya no existe, no hace nada.

### <a id="addanalysis(_:)" href="#addanalysis(_:)">`addAnalysis(_:)`</a>

```swift
func addAnalysis(_ output: QualityAnalysisOutput) throws
```

Añade un análisis recién terminado, con sus valores por fotograma.

### <a id="recordencoding(_:for:)" href="#recordencoding(_:for:)">`recordEncoding(_:for:)`</a>

```swift
@discardableResult
func recordEncoding(
    _ output: EncodingServiceOutput,
    for experimentID: UUID
) throws -> Int
```

Registra una codificación lograda: el archivo producido, sus medidas y el QP por fotograma.

Los análisis anteriores del experimento se eliminan en la misma transacción: medían otro archivo, y mostrarlos como actuales sería un error.

#### Devuelve

El número de análisis eliminados.

### <a id="discardoutput(ofexperiment:)" href="#discardoutput(ofexperiment:)">`discardOutput(ofExperiment:)`</a>

```swift
func discardOutput(ofExperiment id: UUID) throws
```

Descarta lo que el experimento registraba de su archivo producido, cuando ese archivo ha sido sustituido por una nueva codificación cuyo resultado no se ha podido registrar.

El experimento vuelve a «Errore» (Error), sin medidas, análisis ni QP: mostrarlos describiría un archivo distinto. El marcador se conserva: indica la misma ruta, ahora ocupada por el archivo nuevo, que así no se asigna como destino a otros experimentos.

### <a id="discardoutput(ofaudioexperiment:)" href="#discardoutput(ofaudioexperiment:)">`discardOutput(ofAudioExperiment:)`</a>

```swift
func discardOutput(ofAudioExperiment id: UUID) throws
```

Como [`discardOutput(ofExperiment:)`](/CodecLab/es/experimentrecords/#discardoutput%28ofexperiment:%29), para un experimento de audio.

### <a id="sourceurl(ofexperiment:)" href="#sourceurl(ofexperiment:)">`sourceURL(ofExperiment:)`</a>

```swift
func sourceURL(ofExperiment id: UUID) throws -> URL
```

La ubicación actual del archivo original de un experimento de vídeo; guarda el marcador actualizado.

### <a id="outputurl(ofexperiment:)" href="#outputurl(ofexperiment:)">`outputURL(ofExperiment:)`</a>

```swift
func outputURL(ofExperiment id: UUID) throws -> URL
```

La ubicación actual del vídeo codificado de un experimento; guarda el marcador actualizado.

### <a id="outputurl(ofaudioexperiment:)" href="#outputurl(ofaudioexperiment:)">`outputURL(ofAudioExperiment:)`</a>

```swift
func outputURL(ofAudioExperiment id: UUID) throws -> URL
```

La ubicación actual del archivo .m4a de un experimento de audio; guarda el marcador actualizado.

### <a id="sourceurl(ofaudioexperiment:)" href="#sourceurl(ofaudioexperiment:)">`sourceURL(ofAudioExperiment:)`</a>

```swift
func sourceURL(ofAudioExperiment id: UUID) throws -> URL
```

La ubicación actual del archivo original de un experimento de audio; guarda el marcador actualizado.

### <a id="destinationconflict(_:forexperiment:reserved:)" href="#destinationconflict(_:forexperiment:reserved:)">`destinationConflict(_:forExperiment:reserved:)`</a>

```swift
func destinationConflict(
    _ url: URL,
    forExperiment experimentID: UUID,
    reserved: [URL]
) -> String?
```

Por qué un archivo no puede ser el destino de la codificación de un experimento; `nil` si puede.

Una codificación sustituye el archivo de destino si ya existe: nunca debe ser un archivo original de la Biblioteca, ni el archivo producido por otro experimento, ni un archivo que otra codificación en cola está a punto de producir. Los originales de los experimentos son siempre archivos de la Biblioteca.

#### Parámetros

- `url`

  El destino propuesto.

- `experimentID`

  El experimento que se va a codificar: su archivo anterior se puede sustituir.

- `reserved`

  Los destinos de los trabajos en cola y del que está en curso, de otros experimentos.

### <a id="isfileinuse(_:excluding:)" href="#isfileinuse(_:excluding:)">`isFileInUse(_:excluding:)`</a>

```swift
func isFileInUse(
    _ url: URL,
    excluding excludedIDs: Set<UUID>
) -> Bool
```

Verdadero si un archivo lo usa un elemento distinto de los indicados: un original de la Biblioteca o el archivo de otro experimento.

Antes de mover a la Papelera el archivo de un experimento eliminado se comprueba que ningún otro lo use, para no quitarle a otro experimento su archivo.

## Véase también

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `struct` [`ContentView`](/CodecLab/es/contentview/)

  La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

- `enum` [`ContentSection`](/CodecLab/es/contentsection/)

  Las secciones de la barra lateral, en el orden en que se trabaja.

- `class` [`AppViewModel`](/CodecLab/es/appviewmodel/)

  El punto de encuentro entre la interfaz y el resto de la app.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.
