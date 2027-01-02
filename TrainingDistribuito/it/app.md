---
title: "app"
---

Interfaccia grafica per la presentazione. Avvio: `streamlit run app.py`

Tre schede:

1. **Prova il modello**: il modello addestrato riconosce le entità in una frase (immediato);
2. **Risultati**: tabelle e grafici degli esperimenti, calcolati PRIMA della presentazione;
3. **Cluster Docker**: addestramento distribuito dal vivo, con guasti provocati a comando.

Streamlit riesegue questo script dall'alto in basso a ogni interazione (clic, testo inserito...): per questo non ci sono cicli di attesa, ma solo funzioni che disegnano la pagina.

## <a id="TIPI" href="#TIPI">`TIPI`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L24-L25)

```python
TIPI = {"PER": ("Persona", "#f4a6a6"), "LOC": ("Luogo", "#a6d8f4"),
        "ORG": ("Organizzazione", "#b8e6a6"), "MISC": ("Varie", "#f4dca6")}
```

Per ogni tipo di entità: nome in italiano e colore di evidenziazione.

## <a id="ESEMPI" href="#ESEMPI">`ESEMPI`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L28-L32)

```python
ESEMPI = ["Angela Merkel met Volkswagen executives in Berlin on Monday.",
          "The European Central Bank raised interest rates, Christine Lagarde said in Frankfurt.",
          "Juventus beat Inter Milan 2-1 in Turin on Sunday.",
          "Apple will open a new office in Milan next year, Tim Cook told Reuters.",
          "The United Nations held a summit in Geneva about the crisis in Sudan."]
```

Frasi di esempio proposte nella scheda ① (in inglese, come i dati di addestramento).

## <a id="NOMI_COLONNE" href="#NOMI_COLONNE">`NOMI_COLONNE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L35-L38)

```python
NOMI_COLONNE = {"strategia": "strategia", "worker": "worker", "tempo_epoca": "tempo/epoca (s)",
                "speedup": "speedup", "efficienza": "efficienza", "quota_calcolo": "% tempo\ndi calcolo",
                "staleness": "staleness\n(n° di aggiornamenti)",
                "f1_test": "F1 test"}
```

Colonne mostrate nella scheda ② e loro nomi leggibili (i CSV contengono anche le altre metriche).

## <a id="carica_modello" href="#carica_modello">`carica_modello`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L44-L57)

```python
@st.cache_resource
def carica_modello():
```

Ricostruisce il vocabolario dal training e carica i pesi salvati da [`main.py`](/TrainingDistribuito/it/main.html).

Il vocabolario non è salvato su file: si ricostruisce identico dalle frasi di training.

**Restituisce:** Coppia (modello, vocabolario).

## <a id="evidenzia" href="#evidenzia">`evidenzia`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L60-L82)

```python
def evidenzia(parole, etichette):
```

Costruisce l'HTML della frase, con le entità colorate e il loro tipo.

**Argomenti:**

- `parole`: parole della frase.
- `etichette`: etichette previste dal modello, una per parola.

**Restituisce:** Una stringa HTML.

## <a id="scheda_modello" href="#scheda_modello">`scheda_modello`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L85-L113)

```python
def scheda_modello():
```

Scheda ①: l'utente scrive una frase e vede le entità riconosciute, più le metriche del modello.

## <a id="immagine" href="#immagine">`immagine`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L118-L123)

```python
def immagine(file, didascalia):
```

Mostra un grafico salvato da [`main.py`](/TrainingDistribuito/it/main.html), oppure un avviso se il file non esiste ancora.

## <a id="tabella_html" href="#tabella_html">`tabella_html`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L126-L137)

```python
def tabella_html(tabella):
```

Converte la tabella dei risultati in HTML.

La tabella interattiva di Streamlit (`st.dataframe`) non va a capo nelle intestazioni: qui ogni "a capo" nei nomi delle colonne diventa un'interruzione di riga.

## <a id="scheda_risultati" href="#scheda_risultati">`scheda_risultati`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L140-L160)

```python
def scheda_risultati():
```

Scheda ②: tabella riassuntiva e grafici degli esperimenti, letti da `risultati/`.

## <a id="docker" href="#docker">`docker`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L165-L174)

```python
def docker(*argomenti, env=None):
```

Esegue un comando `docker ...` e ne restituisce il risultato (output e codice di uscita).

**Argomenti:**

- `*argomenti`: parti del comando, per esempio ("compose", "up", "-d").
- `env`: variabili d'ambiente aggiuntive (es. {"WORKER": "4"}), lette da docker-compose.yml.

## <a id="elenco_container" href="#elenco_container">`elenco_container`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L177-L183)

```python
def elenco_container():
```

Restituisce i container del progetto (nome, servizio, stato), con il server per primo.

## <a id="punti_dal_log" href="#punti_dal_log">`punti_dal_log`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L186-L194)

```python
def punti_dal_log(log):
```

Estrae dal log del server i punti (epoca, worker attivi, F1) per il grafico dal vivo.

Legge le righe stampate da `parameter_server()`, del tipo: `t= 12.3s epoca=0.50 worker attivi=4 F1 validazione=0.556`

## <a id="stato_addestramento" href="#stato_addestramento">`stato_addestramento`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L197-L210)

```python
def stato_addestramento():
```

Legge lo stato del cluster.

**Restituisce:** Quaterna (container, log del server, finito, in_corso):

- `finito`: il server ha stampato la riga finale "Fine.";
- `in_corso`: ci sono container vivi e l'addestramento non è finito. Vale anche quando il server è stato ucciso ma i worker lo aspettano ancora: si può riavviarlo con «🔄 Riavvia».

## <a id="stato_cluster" href="#stato_cluster">`stato_cluster`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L213-L252)

```python
@st.fragment(run_every='2s')
def stato_cluster():
```

Mostra lo stato dei container (con i pulsanti per ucciderli o riavviarli) e l'andamento dal vivo.

## <a id="scheda_cluster" href="#scheda_cluster">`scheda_cluster`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L255-L301)

```python
def scheda_cluster():
```

Scheda ③: scelta dei parametri, avvio e arresto del cluster Docker, stato dal vivo.

## <a id="pagina" href="#pagina">`pagina`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L306-L316)

```python
def pagina():
```

Disegna l'intera pagina: titolo e tre schede.
