---
title: "nodo_worker"
---

Inicio de un worker en Docker: se conecta al servidor por TCP y toma su propio shard.

El algoritmo es el mismo que el de la versión local ([`worker.py`](/TrainingDistribuito/es/worker.html)). Si el servidor cae, el worker espera a que vuelva a arrancar y se reconecta (el servidor reanuda desde el checkpoint). Se lanza con `python nodo_worker.py` (lo hace docker compose).

Variables de entorno (véase `docker-compose.yml`):

- SERVER: nombre de red del servidor (en docker compose, el nombre del servicio: "server");
- BATCH: batch global;
- RITARDO: segundos de espera adicionales en cada paso;
- LENTO: id del worker que se hace 10 veces más lento (straggler).

## <a id="collegati" href="#collegati">`collegati`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_worker.py#L22-L31)

```python
def collegati(server):
```

Reintenta cada segundo hasta que el servidor responde (al iniciar o después de un fallo suyo).

**Devuelve:** La conexión abierta con el servidor.
