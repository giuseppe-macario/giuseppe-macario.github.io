---
title: "metriche"
---

Official CoNLL metrics: precision, recall and F1 at the ENTITY level.

The calculation is done with seqeval, the reference library for NER, which applies the same rules as the official CoNLL script. An entity counts as correct only if both its boundaries and its type are right: "Banca Centrale" instead of "Banca Centrale Europea" is an error.

- **precision**: of the entities found by the model, how many are right;
- **recall**: of the true entities, how many were found;
- **F1**: harmonic mean of the two, that is, a single number that summarizes them.

## <a id="entita" href="#entita">`entita`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L18-L30)

```python
def entita(etichette):
```

Extracts the entities from a sequence of IOB2 labels.

Example: ["B-PER", "I-PER", "O", "B-LOC"] → {(0, 2, "PER"), (3, 4, "LOC")}

**Arguments:**

- `etichette`: list of the labels of a sentence.

**Returns:** Set of triples (start index, end index excluded, type).

## <a id="valuta" href="#valuta">`valuta`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L33-L51)

```python
def valuta(vere, predette):
```

Compares the predicted labels with the true ones.

**Arguments:**

- `vere`: lists of correct labels, one per sentence.
- `predette`: lists of labels predicted by the model, one per sentence.

**Returns:** Dictionary with precisione, richiamo, f1 and f1_per_tipo ({"LOC": ..., "MISC": ..., "ORG": ..., "PER": ...}). zero_division=0: if the model finds nothing, the value is 0.

## <a id="valuta_modello" href="#valuta_modello">`valuta_modello`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L54-L59)

```python
def valuta_modello(modello, esempi):
```

Has the model predict the labels of the sentences and compares them with the true ones.

**Returns:** The same dictionary as [`valuta()`](#valuta).
