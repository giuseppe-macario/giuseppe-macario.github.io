---
title: "metriche"
---

Métricas oficiales de CoNLL: precisión, exhaustividad y F1 a nivel de ENTIDAD.

El cálculo se hace con seqeval, la biblioteca de referencia para la NER, que aplica las mismas reglas que el script oficial de CoNLL. Una entidad cuenta como correcta solo si son correctos tanto los límites como el tipo: "Banca Centrale" en lugar de "Banca Centrale Europea" es un error.

- **precisión**: de las entidades encontradas por el modelo, cuántas son correctas;
- **exhaustividad**: de las entidades verdaderas, cuántas se han encontrado;
- **F1**: media armónica de las dos, es decir, un único número que las resume.

## <a id="entita" href="#entita">`entita`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L18-L30)

```python
def entita(etichette):
```

Extrae las entidades de una secuencia de etiquetas IOB2.

Ejemplo: ["B-PER", "I-PER", "O", "B-LOC"] → {(0, 2, "PER"), (3, 4, "LOC")}

**Argumentos:**

- `etichette`: lista de las etiquetas de una frase.

**Devuelve:** Conjunto de ternas (índice de inicio, índice de fin excluido, tipo).

## <a id="valuta" href="#valuta">`valuta`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L33-L51)

```python
def valuta(vere, predette):
```

Compara las etiquetas predichas con las verdaderas.

**Argumentos:**

- `vere`: listas de etiquetas correctas, una por frase.
- `predette`: listas de etiquetas predichas por el modelo, una por frase.

**Devuelve:** Diccionario con precisione, richiamo, f1 y f1_per_tipo ({"LOC": ..., "MISC": ..., "ORG": ..., "PER": ...}). zero_division=0: si el modelo no encuentra nada, vale 0.

## <a id="valuta_modello" href="#valuta_modello">`valuta_modello`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L54-L59)

```python
def valuta_modello(modello, esempi):
```

Hace que el modelo prediga las etiquetas de las frases y las compara con las verdaderas.

**Devuelve:** El mismo diccionario que [`valuta()`](#valuta).
