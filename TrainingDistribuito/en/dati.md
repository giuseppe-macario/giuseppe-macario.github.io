---
title: "dati"
---

CoNLL-2003 dataset: download, vocabulary, encoding of sentences into numbers, sharding.

Each sentence is a list of words, each with its label (IOB2 format):

```text
Apple  CEO  John   Ternus  met  Italian  suppliers  in  Rome   .
B-ORG  O    B-PER  I-PER   O    B-MISC   O          O   B-LOC  O
```

`B-` = beginning of an entity, `I-` = continuation, `O` = no entity.

A neural network works with numbers, not words: this module turns each sentence into three sequences of numbers (word indices, word shapes, label indices).

## <a id="URL" href="#URL">`URL`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L20-L21)

```python
URL = ("https://huggingface.co/datasets/extraordinarylab/conll2003/resolve/"
       "04f70077bb8eafd674d1149d4d37a36cf08c96a2/data/{}-00000-of-00001.parquet")
```

Copy of the dataset on Hugging Face, pinned to a precise version (commit): this way the project always uses exactly the same data. `{}` = train, validation or test.

## <a id="CARTELLA" href="#CARTELLA">`CARTELLA`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L25-L25)

```python
CARTELLA = "dati_conll"
```

Local folder in which the downloaded files are saved.

## <a id="PARTI" href="#PARTI">`PARTI`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L28-L28)

```python
PARTI = ("train", "validation", "test")
```

The three parts of the official CoNLL-2003 split.

## <a id="ETICHETTE" href="#ETICHETTE">`ETICHETTE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L31-L31)

```python
ETICHETTE = ["O", "B-PER", "I-PER", "B-ORG", "I-ORG", "B-LOC", "I-LOC", "B-MISC", "I-MISC"]
```

The 9 possible labels. The position in the list is the number used by the model.

## <a id="PAD" href="#PAD">`PAD`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L34-L34)

```python
PAD = 0
```

Padding index: extends short sentences to the length of the longest one in the batch.

## <a id="SCONOSCIUTA" href="#SCONOSCIUTA">`SCONOSCIUTA`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L37-L37)

```python
SCONOSCIUTA = 1
```

Index of the words that are not in the vocabulary.

## <a id="IGNORA" href="#IGNORA">`IGNORA`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L40-L40)

```python
IGNORA = -100
```

Label of the padding positions: PyTorch excludes them from the loss calculation.

## <a id="N_FORME" href="#N_FORME">`N_FORME`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L43-L43)

```python
N_FORME = 6
```

Number of possible shapes: the 5 returned by [`forma()`](#forma) plus padding (0).

## <a id="scarica" href="#scarica">`scarica`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L47-L54)

```python
def scarica():
```

Downloads the three files of the dataset (about 1 MB in all), only if they are not already there.

## <a id="leggi" href="#leggi">`leggi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L57-L67)

```python
def leggi(parte):
```

Reads a part of the dataset from the parquet file.

**Arguments:**

- `parte`: "train", "validation" or "test".

**Returns:** List of sentences; each sentence is a pair (list of words, list of labels).

## <a id="forma" href="#forma">`forma`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L70-L84)

```python
def forma(parola):
```

Classifies the "shape" of a word: capitals and digits are important clues for recognizing proper names, even when the word is not in the vocabulary.

**Returns:** A number from 1 to 5 (0 is reserved for padding).

## <a id="crea_vocabolario" href="#crea_vocabolario">`crea_vocabolario`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L87-L106)

```python
def crea_vocabolario(frasi, frequenza_minima=2):
```

Assigns an integer to each word of the training set.

Words are converted to lowercase (capitals are already described by the shape). Words that are too rare are excluded: the model will treat them as "unknown", and so learns to handle words it has never seen as well.

**Arguments:**

- `frasi`: training sentences, as returned by [`leggi()`](#leggi).
- `frequenza_minima`: how many times a word must appear to enter the vocabulary.

**Returns:** Dictionary {word: index}, with the special indices PAD and SCONOSCIUTA.

## <a id="codifica" href="#codifica">`codifica`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L109-L127)

```python
def codifica(frasi, vocabolario):
```

Turns the sentences into numbers.

**Arguments:**

- `frasi`: list of pairs (words, labels).
- `vocabolario`: dictionary created by [`crea_vocabolario()`](#crea_vocabolario).

**Returns:** List of "examples"; each example is a triple of NumPy arrays with the same length as the sentence: (word indices, shapes, label indices).

## <a id="carica" href="#carica">`carica`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L130-L143)

```python
def carica():
```

Downloads (if needed) and prepares the whole dataset.

The vocabulary is built only from the training set: validation and test must simulate new texts, so their words cannot influence the model.

**Returns:** Pair (esempi, n_parole): `esempi` is a dictionary {"train"/"validation"/"test": list of examples}; `n_parole` is the size of the vocabulary.

## <a id="mini_batch" href="#mini_batch">`mini_batch`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L146-L166)

```python
def mini_batch(esempi, dimensione, seme):
```

Infinite generator of mini-batches, that is, small groups of sentences.

The sentences are reshuffled at every complete pass; the batches always have the same size (across two passes, sentences are taken from both).

**Arguments:**

- `esempi`: encoded sentences to draw from (usually a worker's shard).
- `dimensione`: number of sentences per mini-batch.
- `seme`: seed of the random generator (same seed = same sequence of batches).

**Returns:** A generator: each `next()` produces a list of `dimensione` examples.

## <a id="crea_shard" href="#crea_shard">`crea_shard`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L169-L184)

```python
def crea_shard(esempi, n, seme=0):
```

Divides the sentences into n parts of (almost) equal size, one per worker (Sharding pattern).

The sentences are shuffled first, so each shard is a representative sample. With the same seed, every process obtains exactly the same split.

**Arguments:**

- `esempi`: encoded sentences to divide.
- `n`: number of shards (= number of workers).
- `seme`: seed of the shuffle.

**Returns:** List of n lists of examples.
