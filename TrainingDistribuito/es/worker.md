---
title: "worker"
---

Worker del parameter server: calcula gradientes sobre su propio shard de datos.

El worker se comunica con el servidor mediante una conexión que ofrece `send()` y `recv()`: una Pipe en la versión local, un socket TCP en la versión Docker. El código es el mismo.

Ciclo de trabajo:

1. PULL: recibe del servidor los pesos actualizados;
2. calcula el gradiente en un mini-batch de su propio shard;
3. PUSH: envía el gradiente al servidor.

Los intercambios son **dispersos**: de la tabla de las palabras, que contiene alrededor del 90 % de los parámetros, viajan solo las filas de las palabras presentes en el mini-batch. Por eso el worker elige el mini-batch por adelantado y comunica al servidor qué filas necesitará.

## <a id="worker" href="#worker">`worker`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/worker.py#L24-L66)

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

Ejecuta el ciclo de trabajo del worker hasta que el servidor comunica el final (None).

**Argumentos:**

- `conn`: conexión con el servidor (Pipe o socket TCP).
- `wid`: número identificativo del worker (0, 1, 2...).
- `n_worker`: número total de workers; cada uno procesa batch/n_worker frases por paso.
- `shard`: la parte de las frases de entrenamiento asignada a este worker.
- `n_parole`: tamaño del vocabulario (hace falta para crear el modelo).
- `batch`: batch global.
- `seme`: semilla aleatoria; cada worker usa seme + wid, para tener órdenes de los datos distintos.
- `ritardo`: segundos de espera añadidos a cada paso, para simular una máquina lenta.
- `guasto_al_passo`: si se indica, el worker muere de golpe en ese paso (fallo simulado).

El primer mensaje enviado al servidor contiene solo las filas que hacen falta para el primer mini-batch. Cada mensaje siguiente es la tupla (wid, versión de los pesos usados, filas del gradiente, gradiente, frases procesadas, segundos de cálculo, filas para el siguiente mini-batch).
