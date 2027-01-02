---
title: "ps_locale"
---

Starts the parameter server with the workers in local processes, connected through Pipes.

It is the version used for the measurement experiments. The actual algorithm is in [`parameter_server.py`](/TrainingDistribuito/en/parameter_server.html) and [`worker.py`](/TrainingDistribuito/en/worker.html): this module merely creates the processes and the connections between them.

## <a id="addestra_ps" href="#addestra_ps">`addestra_ps`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/ps_locale.py#L15-L51)

```python
def addestra_ps(
    esempi,
    n_parole,
    n_worker,
    modalita='sincrona',
    epoche=EPOCHE,
    batch=BATCH,
    lr=LR,
    seme=0,
    lenti=None,
    guasti=None,
    elastico=True
):
```

Trains the model with a parameter server and n_worker local processes.

**Arguments:**

- `esempi`: dictionary of the examples (train, validation, test).
- `n_parole`: size of the vocabulary.
- `n_worker`: number of workers.
- `modalita`: "sincrona" (synchronous) or "asincrona" (asynchronous).
- `epoche`: complete passes over the training set.
- `batch`: global batch.
- `lr`: learning rate.
- `seme`: random seed (initial weights, shards, data order, dropout).
- `lenti`: dictionary {worker id: seconds of delay per step}, to simulate slow machines.
- `guasti`: dictionary {worker id: step at which the worker dies}, to simulate failures.
- `elastico`: if True the server continues without the dead workers, otherwise it stops.

**Returns:** The dictionary of results (see [`misure.risultato()`](/TrainingDistribuito/en/misure.html#risultato)).
