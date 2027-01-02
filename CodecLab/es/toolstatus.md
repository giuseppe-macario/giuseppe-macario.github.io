---
title: "ToolStatus"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/ToolStatus.swift#L11-L75"
---

Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

```swift
@MainActor
@Observable
final class ToolStatus
```

## Descripción general

Se actualiza con [`check(using:)`](/CodecLab/es/toolstatus/#check%28using:%29) al abrir la ventana; la sección Sistema lo muestra y las demás secciones lo consultan para activar o desactivar los botones.

## Propiedades

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
private(set) var ffmpegVersion: String?
```

La versión de FFmpeg; `nil` si no se ha encontrado.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
private(set) var ffprobeVersion: String?
```

La versión de FFprobe; `nil` si no se ha encontrado.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
private(set) var isH264HardwareEncoderAvailable: Bool?
```

Verdadero si VideoToolbox codifica en H.264; `nil` antes de la verificación.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
private(set) var isHEVCHardwareEncoderAvailable: Bool?
```

Verdadero si VideoToolbox codifica en HEVC; `nil` antes de la verificación.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
private(set) var isLibVMAFAvailable: Bool?
```

Verdadero si FFmpeg incluye libvmaf; `nil` antes de la verificación.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
private(set) var isAppleAACAvailable: Bool?
```

Verdadero si FFmpeg incluye el codificador AAC de AudioToolbox; `nil` antes de la verificación.

### <a id="details" href="#details">`details`</a>

```swift
private(set) var details: [String: String] = [:]
```

La información bajo las entradas de Sistema ("h264", "hevc", "libvmaf", "aac_at"): codificador según FFmpeg, versión de libvmaf y modelos usados.

### <a id="ischecking" href="#ischecking">`isChecking`</a>

```swift
private(set) var isChecking = false
```

Verdadero durante la verificación de las herramientas.

### <a id="haschecked" href="#haschecked">`hasChecked`</a>

```swift
private(set) var hasChecked = false
```

Verdadero después de la primera verificación de las herramientas, con éxito o no.

### <a id="aretoolsavailable" href="#aretoolsavailable">`areToolsAvailable`</a>

```swift
var areToolsAvailable: Bool { get }
```

Verdadero si se han encontrado FFmpeg y FFprobe: sin ellos no se puede importar ni codificar.

## Métodos

### <a id="check(using:)" href="#check(using:)">`check(using:)`</a>

```swift
func check(using services: any MediaServices) async throws
```

Verifica FFmpeg, FFprobe y sus componentes.

#### Parámetros

- `services`

  Los servicios que ejecutan la verificación.

#### Errores

El error de la verificación, si faltan FFmpeg o FFprobe; el estado se actualiza de todos modos.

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

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).
