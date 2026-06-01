# Actividad AE - 1: Conectando y administrando una base de datos PostgreSQL con Node.js

**Estudiante:** Millaray Soto Villa

---

## Respuestas Prácticas

### a. ¿Por qué es mejor utilizar un pool de conexión, en vez de una simple?
Es mejor utilizar un **Pool de conexión** debido a la eficiencia y el rendimiento del servidor. 

Cuando usas una conexión simple (`Client`), cada vez que un usuario hace una solicitud, Node.js tiene que abrir una nueva conexión con PostgreSQL (hacer el apretón de manos, autenticar, etc.) y cerrarla al terminar. Esto consume muchísimos recursos de red y CPU, y si llegan 100 usuarios al mismo tiempo, el servidor colapsará.

El **Pool**, en cambio, mantiene un "estanque" o grupo de conexiones ya abiertas y listas para usar. Cuando llega una solicitud, se le presta una conexión activa al usuario, este hace su consulta, y al terminar, la conexión regresa al Pool en lugar de cerrarse. Esto permite reciclar las conexiones y soportar múltiples usuarios en paralelo de manera óptima.

---

### b. Genera un error en la conexión de la base de datos y explica qué tipo de error es.

**Simulación del error:** Si cambiamos la contraseña en el archivo `.env` por una incorrecta (por ejemplo, `DB_PASSWORD=clave_falsa`) e intentamos hacer una petición al endpoint `/usuarios`, la terminal arrojará el siguiente error capturado por el bloque `catch`:

```text
Error al obtener los datos de la BD: password authentication failed for user "postgres"