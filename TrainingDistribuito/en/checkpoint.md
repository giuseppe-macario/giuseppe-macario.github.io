---
title: "checkpoint"
---

Parameter server checkpoint: saves the state to disk so that it can resume after a failure.

The parameter server is a "single point of failure": if it dies, the training is lost. By saving its state periodically, a restarted server can resume from where it left off.

The state includes:

- the weights of the model;
- the state of the Adam optimizer, which remembers past gradients;
- the counters (sentences processed and version of the weights);
- the number of active workers: when resuming, the server waits only for those.

The workers have no state to save: they receive the weights from the server.

## <a id="salva" href="#salva">`salva`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L19-L36)

```python
def salva(file, modello, ottimizzatore, elaborate, versione, worker):
```

Saves the server's state atomically.

First a temporary file is written, then it is renamed: renaming is an instantaneous operation, so if the server dies halfway through writing, the previous checkpoint stays intact.

**Arguments:**

- `file`: path of the checkpoint.
- `modello, ottimizzatore`: the server's model and optimizer.
- `elaborate`: sentences processed so far.
- `versione`: number of weight updates made so far.
- `worker`: number of workers active at this moment.

## <a id="carica" href="#carica">`carica`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L39-L54)

```python
def carica(file, modello, ottimizzatore):
```

Restores the saved state, if the checkpoint exists.

**Arguments:**

- `file`: path of the checkpoint.
- `modello, ottimizzatore`: objects into which to load the saved state.

**Returns:** Pair (elaborate, versione); (0, 0) if the checkpoint does not exist.

## <a id="worker_attivi" href="#worker_attivi">`worker_attivi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L57-L60)

```python
def worker_attivi(file):
```

Returns the number of workers active at the last save, or None if there is no checkpoint (or if `file` is None).
