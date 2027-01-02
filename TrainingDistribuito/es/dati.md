---
title: "dati"
---

Dataset CoNLL-2003: descarga, vocabulario, codificación de las frases en números, sharding.

Cada frase es una lista de palabras, cada una con su etiqueta (formato IOB2):

```text
Apple  CEO  John   Ternus  met  Italian  suppliers  in  Rome   .
B-ORG  O    B-PER  I-PER   O    B-MISC   O          O   B-LOC  O
```

`B-` = inicio de una entidad, `I-` = continuación, `O` = ninguna entidad.

Una red neuronal trabaja con números, no con palabras: este módulo transforma cada frase en tres secuencias de números (índices de las palabras, formas de las palabras, índices de las etiquetas).

## <a id="URL" href="#URL">`URL`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L20-L21)

```python
URL = ("https://huggingface.co/datasets/extraordinarylab/conll2003/resolve/"
       "04f70077bb8eafd674d1149d4d37a36cf08c96a2/data/{}-00000-of-00001.parquet")
```

Copia del dataset en Hugging Face, fijada a una versión precisa (commit): así el proyecto usa siempre exactamente los mismos datos. `{}` = train, validation o test.

## <a id="CARTELLA" href="#CARTELLA">`CARTELLA`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L25-L25)

```python
CARTELLA = "dati_conll"
```

Carpeta local en la que se guardan los archivos descargados.

## <a id="PARTI" href="#PARTI">`PARTI`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L28-L28)

```python
PARTI = ("train", "validation", "test")
```

Las tres partes de la división oficial de CoNLL-2003.

## <a id="ETICHETTE" href="#ETICHETTE">`ETICHETTE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L31-L31)

```python
ETICHETTE = ["O", "B-PER", "I-PER", "B-ORG", "I-ORG", "B-LOC", "I-LOC", "B-MISC", "I-MISC"]
```

Las 9 etiquetas posibles. La posición en la lista es el número que usa el modelo.

## <a id="PAD" href="#PAD">`PAD`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L34-L34)

```python
PAD = 0
```

Índice de relleno: alarga las frases cortas hasta la longitud de la más larga del batch.

## <a id="SCONOSCIUTA" href="#SCONOSCIUTA">`SCONOSCIUTA`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L37-L37)

```python
SCONOSCIUTA = 1
```

Índice de las palabras que no están en el vocabulario.

## <a id="IGNORA" href="#IGNORA">`IGNORA`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L40-L40)

```python
IGNORA = -100
```

Etiqueta de las posiciones de relleno: PyTorch las excluye del cálculo de la pérdida.

## <a id="N_FORME" href="#N_FORME">`N_FORME`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L43-L43)

```python
N_FORME = 6
```

Número de formas posibles: las 5 que devuelve [`forma()`](#forma) más el relleno (0).

## <a id="scarica" href="#scarica">`scarica`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L47-L54)

```python
def scarica():
```

Descarga los tres archivos del dataset (alrededor de 1 MB en total), solo si aún no están.

## <a id="leggi" href="#leggi">`leggi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L57-L67)

```python
def leggi(parte):
```

Lee una parte del dataset del archivo parquet.

**Argumentos:**

- `parte`: "train", "validation" o "test".

**Devuelve:** Lista de frases; cada frase es un par (lista de palabras, lista de etiquetas).

## <a id="forma" href="#forma">`forma`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L70-L84)

```python
def forma(parola):
```

Clasifica la "forma" de una palabra: las mayúsculas y las cifras son indicios importantes para reconocer los nombres propios, incluso cuando la palabra no está en el vocabulario.

**Devuelve:** Un número del 1 al 5 (el 0 está reservado para el relleno).

## <a id="crea_vocabolario" href="#crea_vocabolario">`crea_vocabolario`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L87-L106)

```python
def crea_vocabolario(frasi, frequenza_minima=2):
```

Asigna un número entero a cada palabra del conjunto de entrenamiento.

Las palabras se convierten a minúsculas (la mayúscula ya la describe la forma). Las palabras demasiado raras se excluyen: el modelo las tratará como "desconocidas", y así aprende a manejar también las palabras nunca vistas.

**Argumentos:**

- `frasi`: frases de entrenamiento, tal como las devuelve [`leggi()`](#leggi).
- `frequenza_minima`: cuántas veces debe aparecer una palabra para entrar en el vocabulario.

**Devuelve:** Diccionario {palabra: índice}, con los índices especiales PAD y SCONOSCIUTA.

## <a id="codifica" href="#codifica">`codifica`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L109-L127)

```python
def codifica(frasi, vocabolario):
```

Transforma las frases en números.

**Argumentos:**

- `frasi`: lista de pares (palabras, etiquetas).
- `vocabolario`: diccionario creado por [`crea_vocabolario()`](#crea_vocabolario).

**Devuelve:** Lista de "ejemplos"; cada ejemplo es una terna de arrays NumPy de la misma longitud que la frase: (índices de las palabras, formas, índices de las etiquetas).

## <a id="carica" href="#carica">`carica`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L130-L143)

```python
def carica():
```

Descarga (si hace falta) y prepara todo el dataset.

El vocabulario se construye solo con el conjunto de entrenamiento: validación y test deben simular textos nuevos, así que sus palabras no pueden influir en el modelo.

**Devuelve:** Par (esempi, n_parole): `esempi` es un diccionario {"train"/"validation"/"test": lista de ejemplos}; `n_parole` es el tamaño del vocabulario.

## <a id="mini_batch" href="#mini_batch">`mini_batch`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L146-L166)

```python
def mini_batch(esempi, dimensione, seme):
```

Generador infinito de mini-batches, es decir, de pequeños grupos de frases.

Las frases se vuelven a mezclar en cada pasada completa; los batches tienen siempre el mismo tamaño (entre dos pasadas se toman frases de ambas).

**Argumentos:**

- `esempi`: frases codificadas de las que extraer (normalmente el shard de un worker).
- `dimensione`: número de frases por mini-batch.
- `seme`: semilla del generador aleatorio (misma semilla = misma secuencia de batches).

**Devuelve:** Un generador: cada `next()` produce una lista de `dimensione` ejemplos.

## <a id="crea_shard" href="#crea_shard">`crea_shard`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L169-L184)

```python
def crea_shard(esempi, n, seme=0):
```

Divide las frases en n partes de tamaño (casi) igual, una por worker (patrón Sharding).

Las frases se mezclan primero, así cada shard es una muestra representativa. Con la misma semilla, cada proceso obtiene exactamente la misma división.

**Argumentos:**

- `esempi`: frases codificadas que se van a dividir.
- `n`: número de shards (= número de workers).
- `seme`: semilla de la mezcla.

**Devuelve:** Lista de n listas de ejemplos.
