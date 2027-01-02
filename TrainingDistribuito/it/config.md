---
title: "config"
---

Iperparametri e costanti del progetto, definiti in un solo punto.

Tutti gli altri moduli importano da qui i valori predefiniti: per cambiare, per esempio, il passo di apprendimento in tutto il progetto basta modificarlo in questo file. I valori si possono comunque sostituire da riga di comando (vedi [`main.py`](/TrainingDistribuito/it/main.html)).

## <a id="EPOCHE" href="#EPOCHE">`EPOCHE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L8-L8)

```python
EPOCHE = 5
```

Numero di passaggi completi sulle frasi di training.

## <a id="BATCH" href="#BATCH">`BATCH`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L11-L11)

```python
BATCH = 64
```

Batch GLOBALE: frasi usate per ogni aggiornamento dei pesi. Con N worker ognuno elabora BATCH/N frasi per passo, così il totale resta costante.

## <a id="LR" href="#LR">`LR`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L15-L15)

```python
LR = 0.01
```

Passo di apprendimento (learning rate) dell'ottimizzatore Adam.

## <a id="VALUTAZIONI_PER_EPOCA" href="#VALUTAZIONI_PER_EPOCA">`VALUTAZIONI_PER_EPOCA`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L18-L18)

```python
VALUTAZIONI_PER_EPOCA = 2
```

Quante volte per epoca si misura l'F1 sulla validazione (punti delle curve).

## <a id="PORTA" href="#PORTA">`PORTA`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L21-L21)

```python
PORTA = 6000
```

Porta TCP su cui il parameter server attende i worker (versione Docker).

## <a id="CHIAVE" href="#CHIAVE">`CHIAVE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L24-L24)

```python
CHIAVE = b"parameter-server"
```

Chiave di autenticazione delle connessioni di rete: solo chi la conosce può collegarsi.
