---
title: "allreduce"
---

All-reduce (patrón Collective Communication): ningún servidor central.

Cada proceso tiene una copia completa del modelo y su propio shard de datos. En cada paso:

1. calcula el gradiente sobre su propio mini-batch;
2. ALL-REDUCE: todos los procesos intercambian los gradientes y obtienen su media;
3. cada uno actualiza su propia copia: como han partido iguales, todas siguen siendo idénticas.

El all-reduce es **disperso**: alrededor del 90 % de los parámetros está en la tabla de los vectores de las palabras, pero en cada paso solo tienen gradiente distinto de cero las filas de las palabras presentes en los mini-batches. Se intercambian solo esas, y el resultado es el mismo que se tendría enviando todo.

La comunicación usa `torch.distributed` con el backend "gloo", adecuado para la CPU.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L28-L63)

```python
def media_gradienti(gradienti, n):
```

Calcula la media de los gradientes entre todos los procesos, intercambiando solo las filas usadas.

`dist.all_reduce` combina los tensores de todos los procesos (suma o máximo) y deja el resultado a cada uno. Los tensores deben tener la misma forma en todas partes, pero cada proceso ha usado palabras distintas: por eso primero se ponen de acuerdo sobre las filas que hay que intercambiar. Todos los procesos deben llamar a esta función en el mismo momento; si no, se quedan esperando.

**Argumentos:**

- `gradienti`: lista de arrays NumPy producida por [`modello.gradiente()`](/TrainingDistribuito/es/modello.html#gradiente). El primero es el gradiente de la tabla de las palabras (una fila por palabra).
- `n`: número de procesos.

**Devuelve:** Lista de arrays NumPy con las medias, en el mismo orden y con las mismas formas.

## <a id="processo" href="#processo">`processo`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L66-L102)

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

Código ejecutado por cada uno de los n procesos.

**Argumentos:**

- `rank`: número del proceso (0, 1, ..., n-1). El proceso 0 mide y evalúa.
- `n`: número total de procesos.
- `esempi, n_parole, epoche, batch, lr, seme`: como en [`addestra_allreduce()`](#addestra_allreduce).
- `porta`: puerto TCP en el que se encuentran los procesos para formar el grupo.
- `coda_risultati`: cola en la que el proceso 0 pone los resultados finales.

## <a id="porta_libera" href="#porta_libera">`porta_libera`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L105-L109)

```python
def porta_libera():
```

Pide al sistema operativo un puerto TCP libre (para no chocar con otras ejecuciones).

## <a id="addestra_allreduce" href="#addestra_allreduce">`addestra_allreduce`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L112-L137)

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

Entrena el modelo con n_worker procesos que intercambian los gradientes mediante all-reduce.

**Argumentos:**

- `esempi`: diccionario de los ejemplos (train, validation, test).
- `n_parole`: tamaño del vocabulario.
- `n_worker`: número de procesos.
- `epoche`: pasadas completas por el conjunto de entrenamiento.
- `batch`: batch global (cada proceso elabora batch/n_worker).
- `lr`: tasa de aprendizaje.
- `seme`: semilla aleatoria.

**Devuelve:** El diccionario de los resultados (véase [`misure.risultato()`](/TrainingDistribuito/es/misure.html#risultato)), producido por el proceso 0.
