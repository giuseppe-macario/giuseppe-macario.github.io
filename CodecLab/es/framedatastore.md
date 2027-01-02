---
title: "FrameDataStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FrameDataStore.swift#L18-L104"
---

Los valores de cada fotograma, en archivos separados de las listas principales.

```swift
final class FrameDataStore
```

## Descripción general

Un vídeo de diez minutos tiene decenas de miles de fotogramas: mantener sus valores en las listas de los análisis y de los experimentos las haría enormes, habría que leerlas enteras al iniciar y reescribirlas con cada cambio. Aquí, en cambio, cada análisis y cada codificación tienen su propio archivo, en la carpeta `FrameData` de los datos de CodecLab:

- `analysis-<id>.json`: VMAF, tamaños y tipos de los fotogramas de un análisis ([`AnalysisFrameData`](/CodecLab/es/analysisframedata/));
- `encoding-<id>.json`: el QP de cada fotograma de la codificación por software de un experimento.

La lectura se realiza fuera del hilo principal.

## Inicializadores

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL = StorageLocation.defaultDirectory)
```

Crea el almacén.

#### Parámetros

- `directory`

  La carpeta de datos de CodecLab; los archivos están en su subcarpeta `FrameData`.

## Propiedades

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

La carpeta de los archivos.

## Métodos

### <a id="saveanalysisframes(_:for:)" href="#saveanalysisframes(_:for:)">`saveAnalysisFrames(_:for:)`</a>

```swift
func saveAnalysisFrames(
    _ frames: AnalysisFrameData,
    for analysisID: UUID
) throws
```

Guarda los valores por fotograma de un análisis.

### <a id="savequantization(_:forexperiment:)" href="#savequantization(_:forexperiment:)">`saveQuantization(_:forExperiment:)`</a>

```swift
func saveQuantization(
    _ samples: [FrameQuantizationSample],
    forExperiment experimentID: UUID
) throws
```

Guarda el QP por fotograma de la codificación de un experimento; una lista vacía elimina el archivo.

### <a id="removeanalysisframes(_:)" href="#removeanalysisframes(_:)">`removeAnalysisFrames(_:)`</a>

```swift
func removeAnalysisFrames(_ analysisID: UUID)
```

Elimina los valores por fotograma de un análisis. Que el archivo ya no exista no es un error.

### <a id="removequantization(forexperiment:)" href="#removequantization(forexperiment:)">`removeQuantization(forExperiment:)`</a>

```swift
func removeQuantization(forExperiment experimentID: UUID)
```

Elimina el QP por fotograma de la codificación de un experimento. Que el archivo ya no exista no es un error.

### <a id="hasanalysisframes(_:)" href="#hasanalysisframes(_:)">`hasAnalysisFrames(_:)`</a>

```swift
func hasAnalysisFrames(_ analysisID: UUID) -> Bool
```

Verdadero si el análisis tiene guardados los valores por fotograma.

### <a id="analysisframes(_:)" href="#analysisframes(_:)">`analysisFrames(_:)`</a>

```swift
func analysisFrames(_ analysisID: UUID) async -> AnalysisFrameData?
```

Los valores por fotograma de un análisis, leídos fuera del hilo principal.

#### Devuelve

Los valores, o `nil` si el archivo falta o no es legible.

### <a id="quantization(forexperiment:)" href="#quantization(forexperiment:)">`quantization(forExperiment:)`</a>

```swift
func quantization(forExperiment experimentID: UUID) async -> [FrameQuantizationSample]?
```

El QP por fotograma de la codificación de un experimento, leído fuera del hilo principal.

#### Devuelve

Las muestras, o `nil` si la codificación no las tiene (por ejemplo, VideoToolbox).

## Véase también

### Guardado

- `class` [`JSONStore`](/CodecLab/es/jsonstore/)

  Una lista de elementos guardada en un archivo JSON: es la manera en que CodecLab conserva los datos entre un inicio y otro.

- `struct` [`PersistenceTransaction`](/CodecLab/es/persistencetransaction/)

  Varios guardados que tienen éxito todos o ninguno: si uno falla, los ya hechos se deshacen reescribiendo el contenido anterior.

- `enum` [`StorageLocation`](/CodecLab/es/storagelocation/)

  Dónde conserva CodecLab sus datos.
