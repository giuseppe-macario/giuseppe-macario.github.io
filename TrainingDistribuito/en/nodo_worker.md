---
title: "nodo_worker"
---

Starts a worker in Docker: it connects to the server over TCP and takes its own shard.

The algorithm is the same as in the local version ([`worker.py`](/TrainingDistribuito/en/worker.html)). If the server goes down, the worker waits for it to restart and reconnects (the server resumes from the checkpoint). It is launched with `python nodo_worker.py` (docker compose does it).

Environment variables (see `docker-compose.yml`):

- SERVER: network name of the server (in docker compose, the name of the service: "server");
- BATCH: global batch;
- RITARDO: additional seconds of waiting at each step;
- LENTO: id of the worker to make 10 times slower (straggler).

## <a id="collegati" href="#collegati">`collegati`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_worker.py#L22-L31)

```python
def collegati(server):
```

Retries every second until the server responds (at startup or after it fails).

**Returns:** The open connection to the server.
