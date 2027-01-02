---
title: "misure"
---

Medida del tiempo y de la calidad, común a todas las estrategias de entrenamiento.

El parameter server y el all-reduce usan el mismo [`Cronometro`](#Cronometro) y el mismo formato de los resultados ([`risultato()`](#risultato)), así sus números son directamente comparables.

## <a id="Cronometro" href="#Cronometro">`Cronometro`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L13-L71)

```python
class Cronometro:
```

Mide el tiempo de entrenamiento y, a intervalos regulares, el F1 en validación.

Durante la evaluación el cronómetro está parado: se mide solo el tiempo de entrenamiento, no el que se gasta en calcular el F1.

**Argumentos:**

- `esempi`: diccionario de los ejemplos (el entrenamiento hace falta para contar las frases y la validación, para medir el F1).
- `valutazioni_per_epoca`: cuántas veces por época medir el F1.

**Atributos principales:**

- `tempo`: tiempo de entrenamiento acumulado hasta ahora, en segundos.
- `storia`: lista de puntos (tiempo, época, F1 de validación), uno por cada evaluación.
- `n_frasi`: número de frases de entrenamiento (= frases de una época).

### <a id="Cronometro.__init__" href="#Cronometro.__init__">`Cronometro.__init__`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L32-L39)

```python
Cronometro(esempi, valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA)
```

### <a id="Cronometro.riprendi_da" href="#Cronometro.riprendi_da">`Cronometro.riprendi_da`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L41-L43)

```python
def riprendi_da(elaborate):
```

Tras reanudar desde un checkpoint, alinea la siguiente evaluación con el intervalo regular.

### <a id="Cronometro.controlla" href="#Cronometro.controlla">`Cronometro.controlla`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L45-L59)

```python
def controlla(modello, elaborate):
```

Evalúa el modelo si se han procesado suficientes frases desde la última evaluación.

**Argumentos:**

- `modello`: el modelo que se va a evaluar.
- `elaborate`: frases procesadas en total desde el inicio del entrenamiento.

**Devuelve:** True si ha realizado una evaluación, False en caso contrario.

### <a id="Cronometro.valuta" href="#Cronometro.valuta">`Cronometro.valuta`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L61-L66)

```python
def valuta(modello, elaborate):
```

Para el cronómetro, mide el F1 en validación, registra el punto y vuelve a arrancar.

### <a id="Cronometro.concludi" href="#Cronometro.concludi">`Cronometro.concludi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L68-L71)

```python
def concludi(modello, elaborate):
```

Última evaluación al final del entrenamiento, si no se acaba de hacer.

## <a id="risultato" href="#risultato">`risultato`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L74-L96)

```python
def risultato(cronometro, modello, esempi, elaborate, calcolo, staleness=0.0):
```

Recoge los resultados de un entrenamiento en un diccionario, igual para todas las estrategias.

**Argumentos:**

- `cronometro`: el [`Cronometro`](#Cronometro) usado durante el entrenamiento.
- `modello`: el modelo entrenado (se evalúa con el conjunto de test).
- `esempi`: diccionario de los ejemplos.
- `elaborate`: frases procesadas en total.
- `calcolo`: tiempo medio, por worker, dedicado a calcular gradientes.
- `staleness`: retraso medio de los gradientes (solo en modo asíncrono).

**Devuelve:** Diccionario con las claves storia, tempo, frasi, calcolo, staleness, test, pesi.
