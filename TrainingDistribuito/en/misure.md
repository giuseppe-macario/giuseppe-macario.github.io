---
title: "misure"
---

Measurement of time and quality, shared by all the training strategies.

Parameter server and all-reduce use the same [`Cronometro`](#Cronometro) and the same results format ([`risultato()`](#risultato)), so their numbers are directly comparable.

## <a id="Cronometro" href="#Cronometro">`Cronometro`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L13-L71)

```python
class Cronometro:
```

Measures the training time and, at regular intervals, the F1 on the validation set.

During evaluation the stopwatch is stopped: only the training time is measured, not the time spent computing the F1.

**Arguments:**

- `esempi`: dictionary of the examples (training is needed to count the sentences and validation to measure the F1).
- `valutazioni_per_epoca`: how many times per epoch to measure the F1.

**Main attributes:**

- `tempo`: training time accumulated so far, in seconds.
- `storia`: list of points (time, epoch, validation F1), one for each evaluation.
- `n_frasi`: number of training sentences (= sentences of an epoch).

### <a id="Cronometro.__init__" href="#Cronometro.__init__">`Cronometro.__init__`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L32-L39)

```python
Cronometro(esempi, valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA)
```

### <a id="Cronometro.riprendi_da" href="#Cronometro.riprendi_da">`Cronometro.riprendi_da`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L41-L43)

```python
def riprendi_da(elaborate):
```

After resuming from a checkpoint, aligns the next evaluation with the regular interval.

### <a id="Cronometro.controlla" href="#Cronometro.controlla">`Cronometro.controlla`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L45-L59)

```python
def controlla(modello, elaborate):
```

Evaluates the model if enough sentences have been processed since the last evaluation.

**Arguments:**

- `modello`: the model to evaluate.
- `elaborate`: sentences processed in total since the start of training.

**Returns:** True if it ran an evaluation, False otherwise.

### <a id="Cronometro.valuta" href="#Cronometro.valuta">`Cronometro.valuta`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L61-L66)

```python
def valuta(modello, elaborate):
```

Stops the stopwatch, measures the F1 on the validation set, records the point, starts again.

### <a id="Cronometro.concludi" href="#Cronometro.concludi">`Cronometro.concludi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L68-L71)

```python
def concludi(modello, elaborate):
```

Last evaluation at the end of training, if one has not just been done.

## <a id="risultato" href="#risultato">`risultato`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L74-L96)

```python
def risultato(cronometro, modello, esempi, elaborate, calcolo, staleness=0.0):
```

Collects the results of a training in a dictionary, the same for all strategies.

**Arguments:**

- `cronometro`: the [`Cronometro`](#Cronometro) used during training.
- `modello`: the trained model (it is evaluated on the test set).
- `esempi`: dictionary of the examples.
- `elaborate`: sentences processed in total.
- `calcolo`: average time, per worker, spent computing gradients.
- `staleness`: average delay of the gradients (asynchronous mode only).

**Returns:** Dictionary with the keys storia, tempo, frasi, calcolo, staleness, test, pesi.
