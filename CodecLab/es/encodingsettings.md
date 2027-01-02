---
title: "EncodingSettings"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L191-L346"
---

Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

```swift
struct EncodingSettings: Codable, Equatable
```

## Descripción general

Es lo que se elige en Experimentos de vídeo. De aquí derivan los argumentos que se pasan a FFmpeg (véase [`EncodingService`](/CodecLab/es/encodingservice/)) y el nombre de la curva en la que acaba la codificación en los gráficos: dos experimentos que difieren solo en el bitrate están en la misma curva.

## Propiedades

### <a id="codec" href="#codec">`codec`</a>

```swift
var codec: VideoCodec = .h264
```

El códec de vídeo.

### <a id="backend" href="#backend">`backend`</a>

```swift
var backend: EncodingBackend = .hardware
```

Codificación por hardware o por software.

### <a id="profile" href="#profile">`profile`</a>

```swift
var profile: VideoProfile = .high
```

El perfil; debe ser uno de los de [`profiles`](/CodecLab/es/videocodec/#profiles).

### <a id="ratecontrolmode" href="#ratecontrolmode">`rateControlMode`</a>

```swift
var rateControlMode: EncodingRateControlMode = .bitrate
```

El modo de control de tasa elegido; por hardware es siempre [`bitrate`](/CodecLab/es/encodingratecontrolmode/#bitrate).

### <a id="crfvalue" href="#crfvalue">`crfValue`</a>

```swift
var crfValue: Int = 23
```

El valor CRF (0–51), para [`constantQuality`](/CodecLab/es/encodingratecontrolmode/#constantquality).

### <a id="quantizervalue" href="#quantizervalue">`quantizerValue`</a>

```swift
var quantizerValue: Int = 23
```

El QP de los fotogramas P (0–51), para [`constantQuantizer`](/CodecLab/es/encodingratecontrolmode/#constantquantizer).

### <a id="videobitratekbps" href="#videobitratekbps">`videoBitrateKbps`</a>

```swift
var videoBitrateKbps: Int = 1000
```

El bitrate de vídeo objetivo, en kb/s, para [`bitrate`](/CodecLab/es/encodingratecontrolmode/#bitrate).

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
var gopSize: Int = 60
```

La distancia máxima entre dos fotogramas clave, en fotogramas.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
var bFrameCount: Int = 3
```

El número máximo de fotogramas B consecutivos; solo por software.

### <a id="audiomode" href="#audiomode">`audioMode`</a>

```swift
var audioMode: AudioEncodingMode = .passthrough
```

Qué hacer con la pista de audio.

### <a id="audiobitratekbps" href="#audiobitratekbps">`audioBitrateKbps`</a>

```swift
var audioBitrateKbps: Int = 128
```

El bitrate de audio, en kb/s, si el audio se recodifica en AAC.

### <a id="clip" href="#clip">`clip`</a>

```swift
var clip: ClipRange? = nil
```

La parte del vídeo que se va a usar; `nil` para el vídeo entero.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
var twoPass: Bool? = nil
```

Verdadero si la codificación es de dos pasadas. CodecLab lo establece por sí solo con [`withStandardPasses`](/CodecLab/es/encodingsettings/#withstandardpasses). Es opcional, así los experimentos guardados antes todavía se pueden leer (y siguen en una pasada, tal como se codificaron). Solo se aplica si [`usesTwoPass`](/CodecLab/es/encodingsettings/#usestwopass).

### <a id="withstandardpasses" href="#withstandardpasses">`withStandardPasses`</a>

```swift
var withStandardPasses: EncodingSettings { get }
```

Los mismos ajustes con el número de pasadas establecido por CodecLab: dos pasadas para las codificaciones por software a bitrate, una para todas las demás (VideoToolbox hace solo una, y CRF y QP no tienen un bitrate que respetar).

### <a id="normalized" href="#normalized">`normalized`</a>

```swift
var normalized: EncodingSettings { get }
```

Los mismos ajustes con los valores que no influyen en la codificación devueltos a los predeterminados.

Dos experimentos que producen el mismo archivo deben resultar iguales aunque el formulario conservara valores ocultos distintos: el CRF cuando se codifica a bitrate, el bitrate cuando se usa el CRF, los fotogramas B por hardware (VideoToolbox no los recibe) o el bitrate de audio cuando el audio se copia. El número de pasadas sigue siendo el guardado, porque un experimento codificado en una pasada es realmente distinto de uno en dos; se pone a cero solo donde no se aplica (véase [`usesTwoPass`](/CodecLab/es/encodingsettings/#usestwopass)).

### <a id="usestwopass" href="#usestwopass">`usesTwoPass`</a>

```swift
var usesTwoPass: Bool { get }
```

Verdadero si la codificación se hace en dos pasadas: solicitada, por software y con control por bitrate.

La primera pasada analiza todo el vídeo; la segunda distribuye los bits sabiendo ya dónde hacen falta. Evita, entre otras cosas, el arranque de muy baja calidad de las codificaciones a bitrate reducido.

### <a id="effectiveratecontrolmode" href="#effectiveratecontrolmode">`effectiveRateControlMode`</a>

```swift
var effectiveRateControlMode: EncodingRateControlMode { get }
```

El modo de control de tasa que se usa realmente.

VideoToolbox usa solo el control por bitrate: CRF y QP valen para los codificadores por software.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
var pixelFormat: String { get }
```

El formato de píxeles del vídeo codificado: siempre 4:2:0, de 10 bits solo para HEVC Main 10.

Fijarlo evita errores con fuentes de 10 bits o 4:2:2/4:4:4 (por ejemplo, H.264 High no acepta los 10 bits).

### <a id="analysispixelformat" href="#analysispixelformat">`analysisPixelFormat`</a>

```swift
var analysisPixelFormat: String { get }
```

El formato en que libvmaf compara el original y el codificado, ya que exige dos entradas con el mismo formato.

### <a id="codecdescription" href="#codecdescription">`codecDescription`</a>

```swift
var codecDescription: String { get }
```

Códec, perfil y tipo de codificador, por ejemplo «H.264 · High · via software».

### <a id="ratecontroldescription" href="#ratecontroldescription">`rateControlDescription`</a>

```swift
var rateControlDescription: String { get }
```

El control de tasa, por ejemplo «Bitrate obiettivo: 1000 kb/s» (Bitrate objetivo) o «Controllo rate: CRF 23» (Control de tasa).

### <a id="structuredescription" href="#structuredescription">`structureDescription`</a>

```swift
var structureDescription: String { get }
```

GOP y fotogramas B, por ejemplo «GOP 60 · B-frame 3» (los fotogramas B se pueden configurar solo por software).

### <a id="curveseriesname" href="#curveseriesname">`curveSeriesName`</a>

```swift
var curveSeriesName: String { get }
```

El nombre de la serie en los gráficos: las pruebas con el mismo nombre están en la misma curva.

Incluye todo excepto el valor de bitrate, CRF o QP, que es lo que varía a lo largo de la curva.

### <a id="curvekey" href="#curvekey">`curveKey`</a>

```swift
var curveKey: CurveKey { get }
```

La curva en la que acaba la codificación, como valor estructurado (véase [`CurveKey`](/CodecLab/es/curvekey/)).

## Métodos

### <a id="isequivalent(to:)" href="#isequivalent(to:)">`isEquivalent(to:)`</a>

```swift
func isEquivalent(to other: EncodingSettings) -> Bool
```

Verdadero si los dos ajustes producen la misma codificación (véase [`normalized`](/CodecLab/es/encodingsettings/#normalized)).

## Métodos de tipo

### <a id="comparisonorder(_:_:)" href="#comparisonorder(_:_:)">`comparisonOrder(_:_:)`</a>

```swift
static func comparisonOrder(
    _ first: (settings: EncodingSettings, measuredKbps: Double?),
    _ second: (settings: EncodingSettings, measuredKbps: Double?)
) -> Bool
```

Verdadero si la primera codificación debe aparecer antes que la segunda, en el orden que acerca las codificaciones que hay que comparar: por bitrate y, a igual bitrate, H.264 antes que HEVC y hardware antes que software.

El bitrate es el objetivo para las codificaciones a bitrate (así la pareja hardware/software con el mismo objetivo queda cerca aunque los bitrates medidos difieran un poco) y el medido para CRF y QP.

#### Parámetros

- `first`

  Ajustes y bitrate medido (en kb/s) de la primera codificación.

- `second`

  Ajustes y bitrate medido de la segunda.

## Véase también

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `enum` [`VideoCodec`](/CodecLab/es/videocodec/)

  Los códecs de vídeo que CodecLab sabe usar: H.264 (también llamado AVC), el más extendido, y H.265 (HEVC), más reciente y eficiente.

- `enum` [`VideoProfile`](/CodecLab/es/videoprofile/)

  El perfil de codificación: el conjunto de herramientas de compresión que el codificador puede usar.

- `enum` [`EncodingBackend`](/CodecLab/es/encodingbackend/)

  Dónde se realiza la codificación: en el bloque de vídeo del chip de Apple (hardware, mediante VideoToolbox) o en la CPU (software, con x264 y x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/es/encodingratecontrolmode/)

  La manera en que el codificador decide cuántos bits usar.

- `enum` [`AudioEncodingMode`](/CodecLab/es/audioencodingmode/)

  Qué hacer con la pista de audio al codificar un vídeo: copiarla tal cual, sin pérdida ni tiempo adicional, o bien recodificarla en AAC a un bitrate elegido.

- `struct` [`ClipRange`](/CodecLab/es/cliprange/)

  La parte del archivo que se usa en los experimentos: un inicio y una duración, en segundos.

- `enum` [`ComparisonSeries`](/CodecLab/es/comparisonseries/)

  Las ocho codificaciones de «Crea serie» (Crear serie): el mismo códec por hardware y por software, a los mismos cuatro bitrates.

- `struct` [`CurveKey`](/CodecLab/es/curvekey/)

  La identidad de una curva calidad/bitrate: todo lo que distingue una configuración, excepto el valor de bitrate, CRF o QP que varía a lo largo de la curva.

- `enum` [`ExperimentStatus`](/CodecLab/es/experimentstatus/)

  El estado de un experimento de vídeo o audio: listo, completado o fallido.

- `struct` [`EncodingOutputInfo`](/CodecLab/es/encodingoutputinfo/)

  Las medidas del vídeo producido por una codificación lograda: tamaño del archivo, duración, bitrate efectivo y tiempo empleado.

- `struct` [`AudioExperiment`](/CodecLab/es/audioexperiment/)

  Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.
