---
title: "nodo_server"
---

Inicio del parameter server en Docker: los workers se conectan por TCP desde otros contenedores.

El algoritmo es el mismo que el de la versión local ([`parameter_server.py`](/TrainingDistribuito/es/parameter_server.html)): cambia solo la manera de crear las conexiones. Se lanza con `python nodo_server.py` (lo hace docker compose).

Configuración mediante variables de entorno (véase `docker-compose.yml`):

- WORKER: número de workers que hay que esperar;
- MODALITA: "sincrona" (síncrona) o "asincrona" (asíncrona);
- ELASTICO: "1" para continuar si un worker muere, "0" para detenerse;
- EPOCHE, LR: duración del entrenamiento y tasa de aprendizaje;
- CHECKPOINT: archivo del checkpoint (vacío = desactivado);
- VALUTAZIONI: evaluaciones por época (más puntos en el gráfico en directo).

## <a id="accetta_worker" href="#accetta_worker">`accetta_worker`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_server.py#L23-L35)

```python
def accetta_worker(n):
```

Espera a que se conecten n workers y asigna un número a cada uno (registro).

**Devuelve:** Diccionario {id del worker: conexión}.
