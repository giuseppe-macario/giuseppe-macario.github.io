---
title: "main"
---

Esperimenti di training distribuito per la NER su CoNLL-2003: misure, tabelle e grafici.

Esempi:

```text
python main.py                                           # confronto completo (~30-45 min con 4 core)
python main.py --worker 1 2 --ripetizioni 1 --epoche 1   # prova veloce
python main.py --esperimento lento --epoche 2            # sincrono vs asincrono con un worker lento
python main.py --esperimento guasti --epoche 2           # un worker muore durante l'addestramento
python main.py --esperimento modello --epoche 10         # salva il modello per l'interfaccia grafica
```

Tutti i risultati (CSV, grafici, modello) vengono salvati nella cartella `risultati/`.

## <a id="STRATEGIE" href="#STRATEGIE">`STRATEGIE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L28-L28)

```python
STRATEGIE = ["ps_sincrona", "ps_asincrona", "allreduce"]
```

Le tre strategie confrontate: parameter server sincrono, asincrono, e all-reduce.

## <a id="COLONNE" href="#COLONNE">`COLONNE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L31-L32)

```python
COLONNE = ["strategia", "worker", "tempo_epoca", "frasi_al_secondo", "speedup", "efficienza",
           "quota_calcolo", "staleness", "tempo_a_soglia", "f1_test", "precisione", "richiamo"]
```

Colonne della tabella riassuntiva (`risultati/riepilogo.csv`).

## <a id="esegui" href="#esegui">`esegui`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L38-L55)

```python
def esegui(strategia, esempi, n_parole, n, a, seme=0, **opzioni):
```

Esegue un addestramento con la strategia indicata.

**Argomenti:**

- `strategia`: uno dei nomi in [`STRATEGIE`](#STRATEGIE).
- `esempi, n_parole`: dati e dimensione del vocabolario.
- `n`: numero di worker.
- `a`: argomenti da riga di comando (epoche, batch, lr).
- `seme`: seme casuale della ripetizione.
- `**opzioni`: opzioni aggiuntive del parameter server (lenti, guasti, elastico).

**Restituisce:** Il dizionario dei risultati (vedi [`misure.risultato()`](/TrainingDistribuito/it/misure.html#risultato)).

## <a id="confronto" href="#confronto">`confronto`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L58-L73)

```python
def confronto(esempi, n_parole, a):
```

Esperimento principale: ogni strategia con ogni numero di worker, ripetuta con semi diversi.

Stampa l'avanzamento, poi la tabella riassuntiva, e salva CSV e grafici.

## <a id="riga" href="#riga">`riga`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L76-L91)

```python
def riga(strategia, n, seme, r, epoche):
```

Trasforma i risultati di un singolo addestramento in una riga di tabella.

**Restituisce:** Dizionario con le misure dell'addestramento (una riga di `risultati/esecuzioni.csv`).

## <a id="media_dev" href="#media_dev">`media_dev`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L96-L99)

```python
def media_dev(gruppo, chiave):
```

Restituisce media e deviazione standard del valore `chiave` nelle righe del gruppo.

## <a id="statistiche" href="#statistiche">`statistiche`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L102-L136)

```python
def statistiche(esecuzioni, lista_worker):
```

Riassume le ripetizioni: media ± deviazione standard per (strategia, numero di worker).

Calcola anche speedup, efficienza e tempo a soglia, rispetto a un riferimento comune: l'all-reduce con 1 worker, cioè un solo processo che di fatto non comunica.

**Restituisce:** Terna (tabella, tempo per epoca del riferimento, soglia di F1 usata per il tempo a soglia).

## <a id="stampa_e_salva" href="#stampa_e_salva">`stampa_e_salva`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L139-L148)

```python
def stampa_e_salva(esecuzioni, tabella, t_base, soglia):
```

Stampa la tabella riassuntiva e salva i due file CSV (dettaglio e riepilogo).

## <a id="grafici_confronto" href="#grafici_confronto">`grafici_confronto`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L153-L170)

```python
def grafici_confronto(esecuzioni, tabella, lista_worker):
```

Disegna i grafici del confronto: speedup e qualità nel tempo.

## <a id="curve" href="#curve">`curve`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L173-L188)

```python
def curve(titolo, file, prove, esempi, n_parole, a):
```

Esegue alcune varianti e ne disegna le curve F1-tempo (esperimenti "lento" e "guasti").

**Argomenti:**

- `titolo, file`: titolo del grafico e nome del file PNG.
- `prove`: lista di terne (nome da mostrare, strategia, opzioni del parameter server).
- `esempi, n_parole, a`: dati e argomenti da riga di comando.

## <a id="disegna" href="#disegna">`disegna`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L191-L193)

```python
def disegna(storia, etichetta, stile='.-'):
```

Disegna la curva dell'F1 di validazione in funzione del tempo di addestramento.

## <a id="salva_grafico" href="#salva_grafico">`salva_grafico`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L196-L200)

```python
def salva_grafico(titolo, file):
```

Completa il grafico corrente (titolo, griglia, legenda) e lo salva in `risultati/`.

## <a id="salva_modello" href="#salva_modello">`salva_modello`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L203-L208)

```python
def salva_modello(r, epoche):
```

Salva pesi e metriche del modello addestrato, usati dall'interfaccia grafica ([`app.py`](/TrainingDistribuito/it/app.html)).

## <a id="salva_csv" href="#salva_csv">`salva_csv`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L211-L217)

```python
def salva_csv(file, righe):
```

Salva una lista di dizionari come file CSV (le chiavi diventano le colonne).
