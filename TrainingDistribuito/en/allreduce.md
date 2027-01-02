---
title: "allreduce"
---

All-reduce (Collective Communication pattern): no central server.

Each process has a complete copy of the model and its own shard of data. At each step:

1. it computes the gradient on its own mini-batch;
2. ALL-REDUCE: all the processes exchange their gradients and obtain their average;
3. each one updates its own copy: having started out equal, they all stay identical.

The all-reduce is **sparse**: about 90% of the parameters are in the table of word vectors, but at each step only the rows of the words present in the mini-batches have a non-zero gradient. Only those are exchanged, and the result is the same as sending everything.

Communication uses `torch.distributed` with the "gloo" backend, suited to the CPU.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L28-L63)

```python
def media_gradienti(gradienti, n):
```

Computes the average of the gradients across all processes, exchanging only the rows used.

`dist.all_reduce` combines the tensors of all processes (sum or maximum) and leaves the result with each of them. The tensors must have the same shape everywhere, but each process has used different words: so they first agree on the rows to exchange. All processes must call this function at the same time, otherwise they are left waiting.

**Arguments:**

- `gradienti`: list of NumPy arrays produced by [`modello.gradiente()`](/TrainingDistribuito/en/modello.html#gradiente). The first is the gradient of the word table (one row per word).
- `n`: number of processes.

**Returns:** List of NumPy arrays with the averages, in the same order and with the same shapes.

## <a id="processo" href="#processo">`processo`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L66-L102)

```python
def processo(
    rank,
    n,
    esempi,
    n_parole,
    epoche,
    batch,
    lr,
    seme,
    porta,
    coda_risultati
):
```

Code run by each of the n processes.

**Arguments:**

- `rank`: number of the process (0, 1, ..., n-1). Process 0 measures and evaluates.
- `n`: total number of processes.
- `esempi, n_parole, epoche, batch, lr, seme`: as in [`addestra_allreduce()`](#addestra_allreduce).
- `porta`: TCP port on which the processes meet to form the group.
- `coda_risultati`: queue in which process 0 puts the final results.

## <a id="porta_libera" href="#porta_libera">`porta_libera`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L105-L109)

```python
def porta_libera():
```

Asks the operating system for a free TCP port (so as not to clash with other runs).

## <a id="addestra_allreduce" href="#addestra_allreduce">`addestra_allreduce`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L112-L137)

```python
def addestra_allreduce(
    esempi,
    n_parole,
    n_worker,
    epoche=EPOCHE,
    batch=BATCH,
    lr=LR,
    seme=0
):
```

Trains the model with n_worker processes that exchange gradients through all-reduce.

**Arguments:**

- `esempi`: dictionary of the examples (train, validation, test).
- `n_parole`: size of the vocabulary.
- `n_worker`: number of processes.
- `epoche`: complete passes over the training set.
- `batch`: global batch (each process handles batch/n_worker of it).
- `lr`: learning rate.
- `seme`: random seed.

**Returns:** The dictionary of results (see [`misure.risultato()`](/TrainingDistribuito/en/misure.html#risultato)), produced by process 0.
