---
title: "ps_locale"
---

Inicio del parameter server con los workers en procesos locales, conectados mediante Pipe.

Es la versión usada para los experimentos de medición. El algoritmo propiamente dicho está en [`parameter_server.py`](/TrainingDistribuito/es/parameter_server.html) y [`worker.py`](/TrainingDistribuito/es/worker.html): este módulo se limita a crear los procesos y las conexiones entre ellos.

## <a id="addestra_ps" href="#addestra_ps">`addestra_ps`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/ps_locale.py#L15-L51)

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

Entrena el modelo con un parameter server y n_worker procesos locales.

**Argumentos:**

- `esempi`: diccionario de los ejemplos (train, validation, test).
- `n_parole`: tamaño del vocabulario.
- `n_worker`: número de workers.
- `modalita`: "sincrona" (síncrona) o "asincrona" (asíncrona).
- `epoche`: pasadas completas por el conjunto de entrenamiento.
- `batch`: batch global.
- `lr`: tasa de aprendizaje.
- `seme`: semilla aleatoria (pesos iniciales, shards, orden de los datos, dropout).
- `lenti`: diccionario {id del worker: segundos de retraso por paso}, para simular máquinas lentas.
- `guasti`: diccionario {id del worker: paso en el que el worker muere}, para simular fallos.
- `elastico`: si es True, el servidor continúa sin los workers muertos; si no, se detiene.

**Devuelve:** El diccionario de los resultados (véase [`misure.risultato()`](/TrainingDistribuito/es/misure.html#risultato)).
