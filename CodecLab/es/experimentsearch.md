---
title: "ExperimentSearch"
description: "La búsqueda con palabras de Buscar codificaciones: transforma una frase como «HEVC por hardware con VMAF superior a 90» en un filtro."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L142-L641"
---

La búsqueda con palabras de Buscar codificaciones: transforma una frase como «HEVC via hardware su Sintel con VMAF sopra 90» (HEVC por hardware en Sintel con VMAF superior a 90) en un filtro ([`ExperimentSearchFilter`](/CodecLab/es/experimentsearchfilter/)).

```swift
enum ExperimentSearch
```

## Descripción general

La frase la interpreta el código, con un vocabulario italiano pequeño y cerrado: nombres de los vídeos, códecs, codificadores, bitrate en kb/s o Mb/s, VMAF medio y mínimo, y las palabras que indican el sentido («sopra» por encima, «sotto» por debajo, «tra … e …» entre … y …). Si en la frase queda aunque sea una sola palabra desconocida, la frase no se usa a medias: Apple Intelligence, si está disponible, la reescribe con el vocabulario de CodecLab, la reescritura se muestra al usuario y el código la interpreta como cualquier otra frase. Ningún número de los resultados pasa por el modelo lingüístico.

## Propiedades de tipo

### <a id="isappleintelligenceavailable" href="#isappleintelligenceavailable">`isAppleIntelligenceAvailable`</a>

```swift
static var isAppleIntelligenceAvailable: Bool { get }
```

Verdadero si Apple Intelligence está disponible en este Mac.

### <a id="languagemodeldetail" href="#languagemodeldetail">`languageModelDetail`</a>

```swift
static var languageModelDetail: String { get }
```

Las características del modelo, pedidas a Foundation Models, para la sección Sistema: por ejemplo "Foundation Models · contesto di 8192 token · 16 lingue, italiano compreso · macOS 27.2.1" (contexto de 8192 tokens, 16 idiomas, italiano incluido).

El modelo no declara un número de versión: es el incluido en macOS, cuya versión se indica.

### <a id="unavailablereason" href="#unavailablereason">`unavailableReason`</a>

```swift
static var unavailableReason: String { get }
```

El motivo por el que Apple Intelligence no está disponible, para mostrarlo al usuario.

## Métodos de tipo

### <a id="interpret(_:sourcenames:)" href="#interpret(_:sourcenames:)">`interpret(_:sourceNames:)`</a>

```swift
static func interpret(
    _ query: String,
    sourceNames: [String]
) -> Interpretation
```

Interpreta una frase con el vocabulario de CodecLab.

#### Parámetros

- `query`

  La frase del usuario.

- `sourceNames`

  Los nombres de los vídeos originales de la Biblioteca.

#### Devuelve

El filtro y las palabras no reconocidas.

### <a id="reconciled(_:query:sourcenames:)" href="#reconciled(_:query:sourcenames:)">`reconciled(_:query:sourceNames:)`</a>

```swift
static func reconciled(
    _ rewritten: ExperimentSearchFilter,
    query: String,
    sourceNames: [String]
) -> ExperimentSearchFilter
```

El filtro final de una búsqueda reformulada por Apple Intelligence, corregido por el código.

El modelo a veces añade condiciones no pedidas (por ejemplo, un códec copiado del esquema de un ejemplo del prompt) y a veces olvida alguna (por ejemplo, "hardware"). Dos correcciones, que no dependen del modelo, afectan al vídeo, al códec y al tipo de codificador:

- una condición se mantiene solo si en la frase hay una palabra que la nombra, aunque tenga una errata;
- una condición que el código ha reconocido en la frase, y que el modelo ha omitido, se vuelve a poner; pero no si la frase contiene una negación, porque "non hardware" (no hardware) no quiere decir "hardware".

Las condiciones sobre los números (bitrate y VMAF) siguen siendo las de la reformulación: el prompt pide traducir a números también expresiones como "due mega" (dos megas) o "buona qualità" (buena calidad).

#### Parámetros

- `rewritten`

  El filtro obtenido de la reformulación.

- `query`

  La frase escrita por el usuario.

- `sourceNames`

  Los nombres de los vídeos originales de la Biblioteca.

#### Devuelve

El filtro que se va a usar.

### <a id="phrase(for:sourcenames:)" href="#phrase(for:sourcenames:)">`phrase(for:sourceNames:)`</a>

```swift
static func phrase(
    for filter: ExperimentSearchFilter,
    sourceNames: [String]
) -> String
```

El filtro escrito como frase de búsqueda, por ejemplo "HEVC hardware su Sintel sotto 1 Mb/s" (HEVC por hardware en Sintel por debajo de 1 Mb/s): es la frase mostrada después de una reformulación, y corresponde siempre a las etiquetas.

Al releerla con [`interpret(_:sourceNames:)`](/CodecLab/es/experimentsearch/#interpret%28_:sourcenames:%29) se obtiene el mismo filtro.

#### Parámetros

- `filter`

  El filtro.

- `sourceNames`

  Los nombres de los vídeos originales de la Biblioteca, para nombrar el vídeo con una de sus palabras.

### <a id="resembles(_:_:)" href="#resembles(_:_:)">`resembles(_:_:)`</a>

```swift
nonisolated static func resembles(
    _ word: String,
    _ keyword: String
) -> Bool
```

Verdadero si una palabra de la frase es la palabra clave, aunque tenga una errata o cifras en lugar de letras ("s0ftwar3" por "software").

Las palabras clave breves o con cifras ("avc", "h264") deben coincidir: con una letra distinta ya serían otra palabra.

### <a id="normalized(_:)" href="#normalized(_:)">`normalized(_:)`</a>

```swift
static func normalized(_ text: String) -> String
```

La frase en minúsculas, sin acentos y con las expresiones comunes reducidas a una palabra: "H.264" → "h264", "H.265" → "hevc", "kb/s" → "kbps", "Mb/s" → "mbps", "1,5" → "1.5", "≥" → "sopra".

### <a id="tokens(of:)" href="#tokens(of:)">`tokens(of:)`</a>

```swift
static func tokens(of text: String) -> [String]
```

Las palabras de una frase ya normalizada: letras y cifras, y los números con el punto decimal.

### <a id="identifyingword(of:among:)" href="#identifyingword(of:among:)">`identifyingWord(of:among:)`</a>

```swift
static func identifyingWord(
    of sourceName: String,
    among sourceNames: [String]
) -> String?
```

La palabra con la que se puede nombrar un vídeo en la búsqueda, por ejemplo "Sintel" para "sintel_1080p.mov"; `nil` si el nombre no tiene palabras que lo distingan de los demás vídeos.

### <a id="rewrite(_:sourcenames:)" href="#rewrite(_:sourcenames:)">`rewrite(_:sourceNames:)`</a>

```swift
static func rewrite(
    _ query: String,
    sourceNames: [String]
) async throws -> String
```

Hace que Apple Intelligence reescriba una frase con el vocabulario de CodecLab.

El modelo devuelve solo una frase, que luego el código interpreta y que se muestra al usuario: un error es visible y nunca entra en los números.

#### Parámetros

- `query`

  La frase del usuario.

- `sourceNames`

  Los nombres de los vídeos originales de la Biblioteca.

#### Devuelve

La frase reescrita, en una línea.

## Estructura <a id="interpretation" href="#interpretation">`Interpretation`</a>

```swift
struct Interpretation: Equatable
```

El resultado de la interpretación de una frase.

## Propiedades de Interpretation

### <a id="interpretation/filter" href="#interpretation/filter">`filter`</a>

```swift
var filter = ExperimentSearchFilter()
```

El filtro obtenido de las palabras reconocidas.

### <a id="interpretation/unknownwords" href="#interpretation/unknownwords">`unknownWords`</a>

```swift
var unknownWords: [String] = []
```

Las palabras que el código no ha reconocido, en el orden de la frase.

### <a id="interpretation/iscomplete" href="#interpretation/iscomplete">`isComplete`</a>

```swift
var isComplete: Bool { get }
```

Verdadero si se ha reconocido cada palabra de la frase.

## Véase también

### Búsqueda

- `struct` [`ExperimentSearchFilter`](/CodecLab/es/experimentsearchfilter/)

  El filtro de Buscar codificaciones: las condiciones que debe cumplir una codificación para aparecer entre los resultados.
