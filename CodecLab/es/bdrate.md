---
title: "BDRate"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/BDRate.swift#L19-L360"
---

El BD-rate (Bjøntegaard Delta rate): cuánto bitrate de más o de menos necesita una configuración respecto a otra para obtener la misma calidad.

```swift
enum BDRate
```

## Descripción general

Es el número estándar para comparar dos codificadores: −30 % significa que, a igual calidad, la configuración examinada usa un 30 % menos de bitrate que la de referencia. CodecLab lo muestra debajo de la curva calidad/bitrate, comparando el software con el hardware y HEVC con H.264.

El cálculo aproxima el logaritmo del bitrate con un polinomio de tercer grado de la calidad y hace la media en el intervalo de calidad común a las dos curvas. Cuando la calidad se acerca al máximo (VMAF casi 100 a varios bitrates) el polinomio oscila y daría valores absurdos: en ese caso, reconocible porque el polinomio no siempre crece con la calidad, se usa una interpolación a trozos que no puede oscilar (PCHIP), como en la versión actualizada del método.

## Propiedades de tipo

### <a id="minimumpointcount" href="#minimumpointcount">`minimumPointCount`</a>

```swift
static let minimumPointCount = 3
```

El mínimo de puntos por curva: con 3 se usa un polinomio de segundo grado.

## Métodos de tipo

### <a id="comparisons(of:)" href="#comparisons(of:)">`comparisons(of:)`</a>

```swift
static func comparisons(of points: [QualityCurvePoint]) -> [Comparison]
```

Las comparaciones significativas entre las curvas de un gráfico.

- Cada curva de software se compara con la curva de hardware del mismo códec y perfil (con el mismo GOP, si la hay): cuánto bitrate ahorra el software, es decir, cuánto se pierde con el hardware.
- Cada curva HEVC se compara con la curva H.264 del mismo tipo de codificador (con el mismo GOP, si la hay).

Si ninguna pareja corresponde a estas reglas, todas las curvas se comparan con la primera H.264 en el orden de las curvas ([`CurveKey`](/CodecLab/es/curvekey/)), o con la primera de todas.

Las codificaciones con un bitrate demasiado alto ([`isOffTarget`](/CodecLab/es/qualitycurvepoint/#isofftarget)) no entran en el cálculo.

#### Parámetros

- `points`

  Los puntos del gráfico, de una o más curvas.

#### Devuelve

Las comparaciones, en el orden de las reglas; vacío si hay una sola curva.

### <a id="percent(reference:test:)" href="#percent(reference:test:)">`percent(reference:test:)`</a>

```swift
static func percent(
    reference: [Point],
    test: [Point]
) -> Double?
```

El BD-rate de una curva respecto a otra.

Con 4 o más puntos por curva es el método clásico, con un polinomio de tercer grado; con 3 puntos el polinomio es de segundo grado, porque no hay suficientes para el tercero.

#### Parámetros

- `reference`

  La curva de referencia.

- `test`

  La curva examinada.

#### Devuelve

La diferencia porcentual de bitrate (−30 significa un 30 % menos de bitrate), o `nil` si una curva tiene menos de 3 puntos o las curvas no tienen calidad en común.

## Estructura <a id="point" href="#point">`Point`</a>

```swift
struct Point
```

Un punto de una curva.

## Propiedades de Point

### <a id="point/bitratekbps" href="#point/bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

### <a id="point/quality" href="#point/quality">`quality`</a>

```swift
let quality: Double
```

## Estructura <a id="comparison" href="#comparison">`Comparison`</a>

```swift
struct Comparison
```

Una comparación entre dos curvas.

## Propiedades de Comparison

### <a id="comparison/series" href="#comparison/series">`series`</a>

```swift
let series: CurveKey
```

La curva examinada.

### <a id="comparison/reference" href="#comparison/reference">`reference`</a>

```swift
let reference: CurveKey
```

La curva de referencia.

### <a id="comparison/seriesname" href="#comparison/seriesname">`seriesName`</a>

```swift
let seriesName: String
```

El nombre de la curva examinada, como en los gráficos.

### <a id="comparison/referencename" href="#comparison/referencename">`referenceName`</a>

```swift
let referenceName: String
```

El nombre de la curva de referencia.

### <a id="comparison/percent" href="#comparison/percent">`percent`</a>

```swift
let percent: Double?
```

El BD-rate; `nil` si no se puede calcular.

### <a id="comparison/reason" href="#comparison/reason">`reason`</a>

```swift
let reason: String?
```

Por qué no se puede calcular el BD-rate, por ejemplo «menos de 3 codificaciones, sin contar las de bitrate demasiado alto»; `nil` si se puede.

## Estructura <a id="monotonecurve" href="#monotonecurve">`MonotoneCurve`</a>

```swift
struct MonotoneCurve
```

Una curva ln(bitrate) en función de la calidad, interpolada a trozos con cúbicas de Hermite monótonas (método de Fritsch y Carlson, llamado PCHIP): pasa por todos los puntos y, entre dos puntos, no sube ni baja más allá de sus valores, por lo que no oscila.

## Inicializadores de MonotoneCurve

### <a id="monotonecurve/init(points:)" href="#monotonecurve/init(points:)">`init(points:)`</a>

```swift
init?(points: [Point])
```

#### Parámetros

- `points`

  Los puntos de la curva (al menos 2, todos con calidades distintas).

#### Devuelve

`nil` si hay menos de 2 puntos o si dos puntos tienen la misma calidad.

## Métodos de MonotoneCurve

### <a id="monotonecurve/value(at:)" href="#monotonecurve/value(at:)">`value(at:)`</a>

```swift
func value(at quality: Double) -> Double
```

ln(bitrate) a la calidad indicada (dentro del intervalo de los puntos).

### <a id="monotonecurve/integral(from:to:)" href="#monotonecurve/integral(from:to:)">`integral(from:to:)`</a>

```swift
func integral(
    from low: Double,
    to high: Double
) -> Double
```

La integral entre dos calidades, con la regla de Simpson en 2000 intervalos: más que suficiente para una curva tan regular.

## Véase también

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/es/qualitycurvegroupbuilder/)

  La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

- `enum` [`QualityCurveMetric`](/CodecLab/es/qualitycurvemetric/)

  La métrica del eje vertical de la curva calidad/bitrate: VMAF medio, PSNR medio de la luminancia o SSIM medio.

- `enum` [`QualityInsights`](/CodecLab/es/qualityinsights/)

  Los dos juicios del informe sobre la calidad, deliberadamente sencillos: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas.

- `enum` [`ReportBuilder`](/CodecLab/es/reportbuilder/)

  La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

- `struct` [`AnalysisReport`](/CodecLab/es/analysisreport/)

  El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.
