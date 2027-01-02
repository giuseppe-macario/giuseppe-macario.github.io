---
title: "config"
---

Hyperparameters and constants of the project, defined in a single place.

All the other modules import the default values from here: to change, for example, the learning rate across the whole project, just edit it in this file. The values can still be overridden from the command line (see [`main.py`](/TrainingDistribuito/en/main.html)).

## <a id="EPOCHE" href="#EPOCHE">`EPOCHE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L8-L8)

```python
EPOCHE = 5
```

Number of complete passes over the training sentences.

## <a id="BATCH" href="#BATCH">`BATCH`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L11-L11)

```python
BATCH = 64
```

GLOBAL batch: sentences used for each update of the weights. With N workers, each one processes BATCH/N sentences per step, so the total stays constant.

## <a id="LR" href="#LR">`LR`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L15-L15)

```python
LR = 0.01
```

Learning rate of the Adam optimizer.

## <a id="VALUTAZIONI_PER_EPOCA" href="#VALUTAZIONI_PER_EPOCA">`VALUTAZIONI_PER_EPOCA`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L18-L18)

```python
VALUTAZIONI_PER_EPOCA = 2
```

How many times per epoch the F1 on the validation set is measured (points of the curves).

## <a id="PORTA" href="#PORTA">`PORTA`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L21-L21)

```python
PORTA = 6000
```

TCP port on which the parameter server waits for the workers (Docker version).

## <a id="CHIAVE" href="#CHIAVE">`CHIAVE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L24-L24)

```python
CHIAVE = b"parameter-server"
```

Authentication key of the network connections: only those who know it can connect.
