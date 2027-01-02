---
title: "modello"
---

BiLSTM model for NER, plus the shared functions used by workers, server and all-reduce.

For each word the model receives the word itself and its "shape" (capitals, digits...). The bidirectional LSTM reads the sentence from left to right AND from right to left, so to decide the label of a word it uses both the context before it and the context after it.

The functions of this module exchange weights and gradients as lists of NumPy arrays, a simple format to send between processes (Pipe) or between machines (TCP sockets).

## <a id="BiLSTM" href="#BiLSTM">`BiLSTM`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L18-L56)

```python
class BiLSTM(nn.Module):
```

Network for NER: word and shape vectors → bidirectional LSTM → label scores.

**Arguments:**

- `n_parole`: size of the vocabulary.
- `dim_parola`: length of the vector that represents each word.
- `dim_forma`: length of the vector that represents each shape.
- `dim_nascosta`: size of the LSTM's internal state, for each direction.

### <a id="BiLSTM.__init__" href="#BiLSTM.__init__">`BiLSTM.__init__`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L29-L38)

```python
BiLSTM(n_parole, dim_parola=64, dim_forma=8, dim_nascosta=64)
```

### <a id="BiLSTM.forward" href="#BiLSTM.forward">`BiLSTM.forward`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L40-L56)

```python
def forward(parole, forme, lunghezze):
```

Computes the label scores for each word of each sentence in the batch.

**Arguments:**

- `parole, forme`: tensors (n_sentences, maximum_length) of indices.
- `lunghezze`: actual length of each sentence (without padding).

**Returns:** Tensor (n_sentences, maximum_length, 9): one score for each label.

## <a id="crea_modello" href="#crea_modello">`crea_modello`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L59-L66)

```python
def crea_modello(n_parole, seme=0):
```

Creates a new model with random initial weights.

With the same seed, different processes create identical models: this is how, in all-reduce, all the copies of the model start out equal.

## <a id="prepara_batch" href="#prepara_batch">`prepara_batch`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L69-L87)

```python
def prepara_batch(esempi):
```

Aligns sentences of different lengths into rectangular tensors, padding with zeros.

**Arguments:**

- `esempi`: list of triples (words, shapes, labels) produced by [`dati.codifica()`](/TrainingDistribuito/en/dati.html#codifica).

**Returns:** Quadruple of tensors (words, shapes, lengths, labels). In the padding positions the labels are IGNORA, so they do not count in the loss.

## <a id="gradiente" href="#gradiente">`gradiente`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L90-L112)

```python
def gradiente(modello, esempi):
```

Computes the gradient of the loss on a mini-batch: it is the job of each worker.

The gradient indicates in which direction to change each weight to reduce the error. The loss is cross-entropy: it penalizes low probabilities assigned to the right label.

**Arguments:**

- `modello`: local copy of the model, with the weights received from the server.
- `esempi`: mini-batch of encoded sentences.

**Returns:** List of NumPy arrays, one for each group of weights of the model (independent copies).

## <a id="righe_usate" href="#righe_usate">`righe_usate`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L115-L121)

```python
def righe_usate(esempi):
```

Returns the rows of the word table needed for a mini-batch.

They are the indices of the words present in the sentences, sorted and without repetitions: the other rows do not affect the calculation and have a zero gradient, so there is no point in transmitting them.

## <a id="leggi_pesi" href="#leggi_pesi">`leggi_pesi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L124-L132)

```python
def leggi_pesi(modello, righe=None):
```

Returns a copy of the model's weights as a list of NumPy arrays (for sending them).

If `righe` is given, only those rows of the word table (the first group of weights) are copied.

## <a id="scrivi_pesi" href="#scrivi_pesi">`scrivi_pesi`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L135-L146)

```python
def scrivi_pesi(modello, pesi, righe=None):
```

Replaces the model's weights with the received ones (list of NumPy arrays).

If `righe` is given, the first group of weights contains only those rows of the word table: the others stay as they were.

## <a id="applica_gradiente" href="#applica_gradiente">`applica_gradiente`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L149-L163)

```python
def applica_gradiente(modello, ottimizzatore, gradienti):
```

Performs one update step of the weights with the received gradients.

It is the job of the parameter server (or of every process, in all-reduce). The Adam optimizer automatically adapts the step size for each weight.

**Arguments:**

- `modello`: the model to update.
- `ottimizzatore`: the Adam optimizer associated with the model.
- `gradienti`: list of NumPy arrays, in the same order as the model's parameters.

## <a id="predici" href="#predici">`predici`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L166-L186)

```python
def predici(modello, esempi, dimensione=256):
```

Has the model predict the label of each word.

**Arguments:**

- `modello`: the trained model.
- `esempi`: encoded sentences.
- `dimensione`: sentences processed at a time (only to limit the memory used).

**Returns:** For each sentence, the list of predicted labels (strings such as "B-PER").

## <a id="etichette_vere" href="#etichette_vere">`etichette_vere`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L189-L191)

```python
def etichette_vere(esempi):
```

Returns, for each sentence, the list of correct labels (strings such as "B-PER").
