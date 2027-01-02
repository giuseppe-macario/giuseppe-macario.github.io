---
title: "worker"
---

Parameter server worker: computes gradients on its own shard of data.

The worker communicates with the server through a connection that offers `send()` and `recv()`: a Pipe in the local version, a TCP socket in the Docker version. The code is the same.

Work cycle:

1. PULL: receives the updated weights from the server;
2. computes the gradient on a mini-batch of its own shard;
3. PUSH: sends the gradient to the server.

The exchanges are **sparse**: of the word table, which contains about 90% of the parameters, only the rows of the words present in the mini-batch travel. For this reason the worker chooses the mini-batch in advance and tells the server which rows it will need.

## <a id="worker" href="#worker">`worker`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/worker.py#L24-L66)

```python
def worker(
    conn,
    wid,
    n_worker,
    shard,
    n_parole,
    batch,
    seme=0,
    ritardo=0.0,
    guasto_al_passo=None
):
```

Runs the worker's work cycle until the server signals the end (None).

**Arguments:**

- `conn`: connection to the server (Pipe or TCP socket).
- `wid`: identifying number of the worker (0, 1, 2...).
- `n_worker`: total number of workers; each processes batch/n_worker sentences per step.
- `shard`: the part of the training sentences assigned to this worker.
- `n_parole`: size of the vocabulary (needed to create the model).
- `batch`: global batch.
- `seme`: random seed; each worker uses seme + wid, to have different data orders.
- `ritardo`: seconds of waiting added to each step, to simulate a slow machine.
- `guasto_al_passo`: if given, the worker dies suddenly at that step (simulated failure).

The first message sent to the server contains only the rows needed for the first mini-batch. Every later message is the tuple (wid, version of the weights used, rows of the gradient, gradient, sentences processed, seconds of computation, rows for the next mini-batch).
