---
title: "modello"
---

Modelo BiLSTM para la NER, más las funciones comunes usadas por workers, servidor y all-reduce.

Para cada palabra el modelo recibe la propia palabra y su "forma" (mayúsculas, cifras...). La LSTM bidireccional lee la frase de izquierda a derecha Y de derecha a izquierda, así para decidir la etiqueta de una palabra usa tanto el contexto anterior como el posterior.

Las funciones de este módulo intercambian pesos y gradientes como listas de arrays NumPy, un formato sencillo de enviar entre procesos (Pipe) o entre máquinas (sockets TCP).

## <a id="BiLSTM" href="#BiLSTM">`BiLSTM`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L18-L56)

```python
class BiLSTM(nn.Module):
```

Red para la NER: vectores de palabras y formas → LSTM bidireccional → puntuaciones de las etiquetas.

**Argumentos:**

- `n_parole`: tamaño del vocabulario.
- `dim_parola`: longitud del vector que representa cada palabra.
- `dim_forma`: longitud del vector que representa cada forma.
- `dim_nascosta`: tamaño del estado interno de la LSTM, para cada dirección.

### <a id="BiLSTM.__init__" href="#BiLSTM.__init__">`BiLSTM.__init__`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L29-L38)

```python
BiLSTM(n_parole, dim_parola=64, dim_forma=8, dim_nascosta=64)
```

### <a id="BiLSTM.forward" href="#BiLSTM.forward">`BiLSTM.forward`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L40-L56)

```python
def forward(parole, forme, lunghezze):
```

Calcula las puntuaciones de las etiquetas para cada palabra de cada frase del batch.

**Argumentos:**

- `parole, forme`: tensores (n_frases, longitud_máxima) de índices.
- `lunghezze`: longitud real de cada frase (sin relleno).

**Devuelve:** Tensor (n_frases, longitud_máxima, 9): una puntuación por cada etiqueta.

## <a id="crea_modello" href="#crea_modello">`crea_modello`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L59-L66)

```python
def crea_modello(n_parole, seme=0):
```

Crea un nuevo modelo con pesos iniciales aleatorios.

Con la misma semilla, procesos distintos crean modelos idénticos: así es como, en el all-reduce, todas las copias del modelo parten iguales.

## <a id="prepara_batch" href="#prepara_batch">`prepara_batch`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L69-L87)

```python
def prepara_batch(esempi):
```

Alinea frases de distinta longitud en tensores rectangulares, rellenando con ceros.

**Argumentos:**

- `esempi`: lista de ternas (palabras, formas, etiquetas) producidas por [`dati.codifica()`](/TrainingDistribuito/es/dati.html#codifica).

**Devuelve:** Cuádrupla de tensores (palabras, formas, longitudes, etiquetas). En las posiciones de relleno las etiquetas valen IGNORA, así no cuentan en la pérdida.

## <a id="gradiente" href="#gradiente">`gradiente`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L90-L112)

```python
def gradiente(modello, esempi):
```

Calcula el gradiente de la pérdida en un mini-batch: es el trabajo de cada worker.

El gradiente indica en qué dirección modificar cada peso para reducir el error. La pérdida es la entropía cruzada: penaliza las probabilidades bajas asignadas a la etiqueta correcta.

**Argumentos:**

- `modello`: copia local del modelo, con los pesos recibidos del servidor.
- `esempi`: mini-batch de frases codificadas.

**Devuelve:** Lista de arrays NumPy, uno por cada grupo de pesos del modelo (copias independientes).

## <a id="righe_usate" href="#righe_usate">`righe_usate`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L115-L121)

```python
def righe_usate(esempi):
```

Devuelve las filas de la tabla de las palabras que hacen falta para un mini-batch.

Son los índices de las palabras presentes en las frases, ordenados y sin repeticiones: las demás filas no influyen en el cálculo y tienen gradiente cero, así que es inútil transmitirlas.

## <a id="leggi_pesi" href="#leggi_pesi">`leggi_pesi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L124-L132)

```python
def leggi_pesi(modello, righe=None):
```

Devuelve una copia de los pesos del modelo como lista de arrays NumPy (para enviarlos).

Si se indica `righe`, de la tabla de las palabras (el primer grupo de pesos) se copian solo esas filas.

## <a id="scrivi_pesi" href="#scrivi_pesi">`scrivi_pesi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L135-L146)

```python
def scrivi_pesi(modello, pesi, righe=None):
```

Sustituye los pesos del modelo por los recibidos (lista de arrays NumPy).

Si se indica `righe`, el primer grupo de pesos contiene solo esas filas de la tabla de las palabras: las demás quedan como estaban.

## <a id="applica_gradiente" href="#applica_gradiente">`applica_gradiente`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L149-L163)

```python
def applica_gradiente(modello, ottimizzatore, gradienti):
```

Realiza un paso de actualización de los pesos con los gradientes recibidos.

Es el trabajo del parameter server (o de cada proceso, en el all-reduce). El optimizador Adam adapta automáticamente la magnitud del paso para cada peso.

**Argumentos:**

- `modello`: el modelo que se va a actualizar.
- `ottimizzatore`: el optimizador Adam asociado al modelo.
- `gradienti`: lista de arrays NumPy, en el mismo orden que los parámetros del modelo.

## <a id="predici" href="#predici">`predici`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L166-L186)

```python
def predici(modello, esempi, dimensione=256):
```

Hace que el modelo prediga la etiqueta de cada palabra.

**Argumentos:**

- `modello`: el modelo entrenado.
- `esempi`: frases codificadas.
- `dimensione`: frases procesadas a la vez (solo para limitar la memoria usada).

**Devuelve:** Para cada frase, la lista de las etiquetas predichas (cadenas como "B-PER").

## <a id="etichette_vere" href="#etichette_vere">`etichette_vere`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L189-L191)

```python
def etichette_vere(esempi):
```

Devuelve, para cada frase, la lista de las etiquetas correctas (cadenas como "B-PER").
