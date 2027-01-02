---
title: "parameter_server"
---

Parameter server: custodia el modelo "oficial" y lo actualiza con los gradientes de los workers.

El servidor no sabe si los workers son procesos locales o contenedores en red: se comunica solo mediante conexiones con `send()` y `recv()` (Pipe en local, sockets TCP en Docker). Si un worker muere, su conexión se cierra y el servidor se da cuenta.

Dos modos:

- **síncrono**: el servidor espera un gradiente de cada worker (barrera), hace la media y actualiza los pesos una vez; después envía a todos los pesos nuevos;
- **asíncrono**: el servidor actualiza los pesos en cuanto llega un gradiente y devuelve los pesos nuevos solo a ese worker, sin esperar a los demás.

Los intercambios son **dispersos**: de la tabla de las palabras cada worker envía solo las filas del gradiente distintas de cero y recibe solo las filas que necesita para el siguiente mini-batch. El resultado es el mismo que se tendría transmitiendo la tabla entera.

## <a id="ricevi" href="#ricevi">`ricevi`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L29-L50)

```python
def ricevi(connessioni):
```

Espera a que al menos un worker haya escrito y devuelve los mensajes recibidos.

Si la conexión de un worker se ha cerrado (worker muerto), lo quita del diccionario: así es como el servidor detecta los fallos.

**Argumentos:**

- `connessioni`: diccionario {id del worker: conexión}; se modifica en caso de fallo.

**Devuelve:** Lista de los mensajes recibidos (puede estar vacía si el único suceso ha sido un fallo).

## <a id="invia" href="#invia">`invia`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L53-L58)

```python
def invia(connessioni, wid, messaggio):
```

Envía un mensaje a un worker; si entretanto ha muerto, lo quita del diccionario.

## <a id="prime_richieste" href="#prime_richieste">`prime_richieste`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L61-L74)

```python
def prime_richieste(connessioni):
```

Recibe de cada worker las filas de la tabla de las palabras para su primer mini-batch.

**Devuelve:** Diccionario {id del worker: filas}. Los workers ya muertos se quitan de `connessioni`.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L77-L93)

```python
def media_gradienti(ricevuti, n_parole):
```

Calcula la media de los gradientes dispersos, reconstruyendo el de la tabla de las palabras.

**Argumentos:**

- `ricevuti`: lista de pares (filas, gradiente): el primer array del gradiente contiene solo esas filas de la tabla de las palabras; todas las demás valen cero.
- `n_parole`: número de filas de la tabla completa.

**Devuelve:** Lista de arrays NumPy, con las formas de los parámetros del modelo.

## <a id="parameter_server" href="#parameter_server">`parameter_server`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L96-L187)

```python
def parameter_server(
    connessioni,
    esempi,
    n_parole,
    modalita='sincrona',
    epoche=EPOCHE,
    lr=LR,
    seme=0,
    elastico=True,
    stampa=False,
    checkpoint=None,
    valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA
):
```

Ejecuta el entrenamiento del lado del servidor.

**Argumentos:**

- `connessioni`: diccionario {id del worker: conexión}, ya abiertas.
- `esempi`: diccionario de los ejemplos (train, validation, test).
- `n_parole`: tamaño del vocabulario.
- `modalita`: "sincrona" (síncrona) o "asincrona" (asíncrona).
- `epoche`: pasadas completas por el conjunto de entrenamiento.
- `lr`: tasa de aprendizaje del optimizador Adam.
- `seme`: semilla para los pesos iniciales del modelo.
- `elastico`: si es True, cuando un worker muere se continúa con los demás; si es False, el servidor se detiene (como un sistema síncrono sin tolerancia a fallos).
- `stampa`: si es True, imprime el progreso en cada evaluación (usado en la versión Docker).
- `checkpoint`: archivo en el que guardar el estado para reanudar después de un fallo (None = ninguno).
- `valutazioni_per_epoca`: cuántas veces por época medir el F1 en validación.

**Devuelve:** El diccionario de los resultados (véase [`misure.risultato()`](/TrainingDistribuito/es/misure.html#risultato)).

Cada mensaje recibido de un worker, después de la primera petición, es la tupla (wid, versión de los pesos usados, filas del gradiente, gradiente, frases procesadas, segundos de cálculo, filas para el siguiente mini-batch).
