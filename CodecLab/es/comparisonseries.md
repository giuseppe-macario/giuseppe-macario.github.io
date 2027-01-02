---
title: "ComparisonSeries"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L445-L545"
---

Las ocho codificaciones de «Crea serie» (Crear serie): el mismo códec por hardware y por software, a los mismos cuatro bitrates.

```swift
enum ComparisonSeries
```

## Descripción general

Es la forma más rápida de comparar los dos codificadores: cuatro puntos por codificador bastan para trazar dos curvas calidad/bitrate y calcular el BD-rate. Los bitrates no son fijos, sino que se adaptan al vídeo: una codificación de prueba (véase [`ComplexityProbe`](/CodecLab/es/complexityprobe/)) mide lo difícil que es comprimirlo, y la serie usa la mitad, el mismo, el doble y el cuádruple de ese valor, sin superar el bitrate del original.

## Propiedades de tipo

### <a id="referencemultipliers" href="#referencemultipliers">`referenceMultipliers`</a>

```swift
static let referenceMultipliers = [0.5, 1, 2, 4]
```

Los cuatro puntos respecto al bitrate de referencia de la codificación de prueba (véase [`ComplexityProbe`](/CodecLab/es/complexityprobe/)): la mitad, igual, el doble y el cuádruple.

La prueba mide lo difícil que es comprimir el vídeo, pero a CRF 23 la calidad, medida con el VMAF, todavía es media (con un CIF ampliado a 1080p, alrededor de 70): hacen falta dos duplicaciones más para llegar a donde la curva se aplana, que es lo más útil de ver. Así la escala va de una calidad pobre a una alta, tanto si el vídeo está casi quieto como si tiene mucho movimiento.

## Métodos de tipo

### <a id="bitrateskbps(referencekbps:sourcebitratekbps:)" href="#bitrateskbps(referencekbps:sourcebitratekbps:)">`bitratesKbps(referenceKbps:sourceBitrateKbps:)`</a>

```swift
static func bitratesKbps(
    referenceKbps: Double,
    sourceBitrateKbps: Double?
) -> [Int]
```

Los cuatro bitrates de la serie, obtenidos del bitrate de referencia de la codificación de prueba.

Si el más alto supera el bitrate del original, la escala se reduce en proporción: por encima de ese valor no hay calidad que recuperar. Los valores se redondean a dos cifras significativas, con un mínimo de 10 kb/s, y cada uno es al menos 1,8 veces el anterior.

El bitrate del original es un límite que nunca se supera: si el mínimo de 10 kb/s y la distancia entre los puntos empujaran la escala más arriba, la escala se reconstruye desde lo alto (el bitrate del original y luego cada punto como máximo a 1/1,8 del siguiente), aun a costa de bajar de los 10 kb/s. Con originales ligerísimos algunos puntos pueden coincidir: se unen, y la serie tiene menos de cuatro bitrates.

#### Parámetros

- `referenceKbps`

  El bitrate de la codificación de prueba, en kb/s.

- `sourceBitrateKbps`

  El bitrate de vídeo del original, en kb/s, si se conoce y si el original está comprimido.

#### Devuelve

Hasta cuatro bitrates crecientes y distintos, en kb/s.

### <a id="settings(from:bitrateskbps:)" href="#settings(from:bitrateskbps:)">`settings(from:bitratesKbps:)`</a>

```swift
static func settings(
    from base: EncodingSettings,
    bitratesKbps: [Int]
) -> [EncodingSettings]
```

Los ocho ajustes de la serie.

El códec y el perfil son los de partida; el control es por bitrate, el único que también funciona por hardware, y por software en dos pasadas.

#### Parámetros

- `base`

  Los ajustes de partida (códec, perfil, GOP, fotogramas B, audio, fragmento…).

- `bitratesKbps`

  Los bitrates de la serie, en kb/s.

#### Devuelve

Primero las codificaciones por hardware y luego las de software, en el orden de los bitrates.

## Véase también

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `struct` [`EncodingSettings`](/CodecLab/es/encodingsettings/)

  Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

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
