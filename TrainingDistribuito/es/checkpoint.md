---
title: "checkpoint"
---

Checkpoint del parameter server: guarda el estado en el disco para poder reanudar después de un fallo.

El parameter server es un "single point of failure" (punto único de fallo): si muere, el entrenamiento se pierde. Al guardar periódicamente su estado, un servidor reiniciado puede reanudar desde donde se había quedado.

El estado comprende:

- los pesos del modelo;
- el estado del optimizador Adam, que recuerda los gradientes pasados;
- los contadores (frases procesadas y versión de los pesos);
- el número de workers activos: al reanudar, el servidor espera solo a esos.

Los workers no tienen estado que guardar: reciben los pesos del servidor.

## <a id="salva" href="#salva">`salva`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L19-L36)

```python
def salva(file, modello, ottimizzatore, elaborate, versione, worker):
```

Guarda el estado del servidor de forma atómica.

Primero se escribe un archivo temporal y luego se le cambia el nombre: el cambio de nombre es una operación instantánea, así que si el servidor muere a mitad de la escritura, el checkpoint anterior queda intacto.

**Argumentos:**

- `file`: ruta del checkpoint.
- `modello, ottimizzatore`: modelo y optimizador del servidor.
- `elaborate`: frases procesadas hasta ahora.
- `versione`: número de actualizaciones de los pesos hechas hasta ahora.
- `worker`: número de workers activos en este momento.

## <a id="carica" href="#carica">`carica`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L39-L54)

```python
def carica(file, modello, ottimizzatore):
```

Restaura el estado guardado, si el checkpoint existe.

**Argumentos:**

- `file`: ruta del checkpoint.
- `modello, ottimizzatore`: objetos en los que cargar el estado guardado.

**Devuelve:** Par (elaborate, versione); (0, 0) si el checkpoint no existe.

## <a id="worker_attivi" href="#worker_attivi">`worker_attivi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L57-L60)

```python
def worker_attivi(file):
```

Devuelve el número de workers activos en el momento del último guardado, o None si no hay checkpoint (o si `file` es None).
