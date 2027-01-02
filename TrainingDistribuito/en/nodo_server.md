---
title: "nodo_server"
---

Starts the parameter server in Docker: the workers connect over TCP from other containers.

The algorithm is the same as in the local version ([`parameter_server.py`](/TrainingDistribuito/en/parameter_server.html)): only the way the connections are created changes. It is launched with `python nodo_server.py` (docker compose does it).

Configuration through environment variables (see `docker-compose.yml`):

- WORKER: number of workers to wait for;
- MODALITA: "sincrona" (synchronous) or "asincrona" (asynchronous);
- ELASTICO: "1" to continue if a worker dies, "0" to stop;
- EPOCHE, LR: duration of the training and learning rate;
- CHECKPOINT: checkpoint file (empty = disabled);
- VALUTAZIONI: evaluations per epoch (more points in the live chart).

## <a id="accetta_worker" href="#accetta_worker">`accetta_worker`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_server.py#L23-L35)

```python
def accetta_worker(n):
```

Waits for n workers to connect and assigns a number to each (registration).

**Returns:** Dictionary {worker id: connection}.
