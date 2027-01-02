---
title: "parameter_server"
---

Parameter server: holds the "official" model and updates it with the workers' gradients.

The server does not know whether the workers are local processes or containers on a network: it communicates only through connections with `send()` and `recv()` (Pipe locally, TCP sockets in Docker). If a worker dies, its connection closes and the server notices.

Two modes:

- **synchronous**: the server waits for a gradient from every worker (barrier), averages them and updates the weights once; then it sends the new weights to all;
- **asynchronous**: the server updates the weights as soon as a gradient arrives and sends the new weights back only to that worker, without waiting for the others.

The exchanges are **sparse**: of the word table, each worker sends only the non-zero rows of the gradient and receives only the rows it needs for the next mini-batch. The result is the same as transmitting the whole table.

## <a id="ricevi" href="#ricevi">`ricevi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L29-L50)

```python
def ricevi(connessioni):
```

Waits until at least one worker has written and returns the messages that have arrived.

If a worker's connection has closed (dead worker), it removes it from the dictionary: this is how the server detects failures.

**Arguments:**

- `connessioni`: dictionary {worker id: connection}; it is modified if there is a failure.

**Returns:** List of the messages received (it can be empty if the only event was a failure).

## <a id="invia" href="#invia">`invia`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L53-L58)

```python
def invia(connessioni, wid, messaggio):
```

Sends a message to a worker; if it has died in the meantime, removes it from the dictionary.

## <a id="prime_richieste" href="#prime_richieste">`prime_richieste`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L61-L74)

```python
def prime_richieste(connessioni):
```

Receives from each worker the rows of the word table for its first mini-batch.

**Returns:** Dictionary {worker id: rows}. Workers that are already dead are removed from `connessioni`.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L77-L93)

```python
def media_gradienti(ricevuti, n_parole):
```

Computes the average of the sparse gradients, rebuilding that of the word table.

**Arguments:**

- `ricevuti`: list of pairs (rows, gradient): the first array of the gradient contains only those rows of the word table; all the others are zero.
- `n_parole`: number of rows of the complete table.

**Returns:** List of NumPy arrays, in the shapes of the model's parameters.

## <a id="parameter_server" href="#parameter_server">`parameter_server`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L96-L187)

```python
def parameter_server(
    connessioni,
    esempi,
    n_parole,
    modalita='sincrona',
    epoche=EPOCHE,
    lr=LR,
    seme=0,
    elastico=True,
    stampa=False,
    checkpoint=None,
    valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA
):
```

Runs the training on the server side.

**Arguments:**

- `connessioni`: dictionary {worker id: connection}, already open.
- `esempi`: dictionary of the examples (train, validation, test).
- `n_parole`: size of the vocabulary.
- `modalita`: "sincrona" (synchronous) or "asincrona" (asynchronous).
- `epoche`: complete passes over the training set.
- `lr`: learning rate of the Adam optimizer.
- `seme`: seed for the initial weights of the model.
- `elastico`: if True, when a worker dies training continues with the others; if False, the server stops (like a synchronous system with no fault tolerance).
- `stampa`: if True, prints the progress at each evaluation (used in the Docker version).
- `checkpoint`: file in which to save the state for resuming after a failure (None = none).
- `valutazioni_per_epoca`: how many times per epoch to measure the F1 on the validation set.

**Returns:** The dictionary of results (see [`misure.risultato()`](/TrainingDistribuito/en/misure.html#risultato)).

Each message received from a worker, after the first request, is the tuple (wid, version of the weights used, rows of the gradient, gradient, sentences processed, seconds of computation, rows for the next mini-batch).
