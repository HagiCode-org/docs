---
title: Guía de Super Commit
description: Conozca los escenarios de uso de Super Commit, cómo activarlo, su flujo de confirmación y sus límites, para mejorar la coherencia y la calidad de los mensajes de commit de Git.
---

## Descripción general

### Qué es Super Commit

Super Commit lee los cambios de código actuales y genera los mensajes de commit según Conventional Commits. El objetivo es directo: dedicar menos tiempo a escribir commits y que el historial quede más claro.

Estos escenarios son los más indicados para usarlo:
- Grandes volúmenes de cambios que hay que confirmar con rapidez
- Cuando quiere mantener un formato estándar en los mensajes de commit
- Cuando hay que combinar varios archivos relacionados en commits conjuntos
- Proyectos con varios repositorios gestionados con MonoSpecs

### Comparación con el commit manual tradicional

| Característica | Commit manual tradicional | Super Commit |
|------|-------------|-------------------|
| **Calidad del commit** | Depende de la experiencia y los hábitos personales, y varía mucho | Generado automáticamente a partir de buenas prácticas, con calidad estable |
| **Velocidad del commit** | Requiere pensar y redactar con cuidado | Se activa con un clic; la IA analiza los cambios y genera el mensaje |
| **Coherencia** | Fácil que aparezcan estilos inconsistentes | Sigue un formato unificado y mantiene el mismo estilo |
| **Gestión de varios repositorios** | Hay que hacer el commit en cada repositorio por separado | Identifica automáticamente el repositorio correcto y hace el commit ahí |
| **Agrupación de commits** | Usted decide manualmente qué cambios van juntos | La IA analiza los cambios y los agrupa de forma razonable |

### Principales ventajas

- **Ahorro de tiempo**: no hace falta escribir el mensaje de commit a mano; con un clic se completa el commit
- **Mayor calidad**: se genera a partir del contexto de los cambios de código, reflejando con más precisión lo que se ha modificado
- **Estilo unificado**: sigue automáticamente Conventional Commits y mantiene limpio el historial de commits
- **Agrupación inteligente**: la IA identifica los cambios relacionados y los organiza en varios commits lógicos
- **Soporte multirrepositorio**: en proyectos gestionados con MonoSpecs, envía cada cambio automáticamente al subrepositorio correcto
- **Trazabilidad**: añade automáticamente la etiqueta Co-Authored-By vigente y permite personalizar el nombre y el correo a nivel de proyecto o global

## Inicio rápido

### Activar la función

En la pestaña Git de HagiCode, busque el botón **Super Commit** y haga clic en él.

![Botón Super Commit](../../img/screenshots/product/git-super-commit/original.avif)

Este botón está en una posición destacada del área de operaciones de Git, normalmente junto al commit habitual.

**Aviso importante**: Super Commit actúa sobre los cambios sin confirmar del repositorio seleccionado (se incluyen tanto los archivos preparados como los no preparados) y crea el commit de verdad. Si necesita deshacerlo, hágalo usted mismo con Git.

Super Commit actúa sobre el repositorio que tiene el foco en la pestaña Git.

### Confirmación antes de iniciar

Al hacer clic en el botón no se ejecuta nada de inmediato: primero se abre el cajón **Confirmación de Super Commit**, que resume cuántos repositorios tienen cambios y le permite revisar las opciones de esta ejecución. Si el repositorio seleccionado no tiene cambios sin confirmar, el botón **Super Commit** queda deshabilitado y muestra el motivo «Super Commit necesita cambios sin confirmar en este repositorio.», así que Super Commit no se inicia.

![Cajón de confirmación de Super Commit](../../img/screenshots/guides/super-commit-confirmation/original.avif)

El cajón incluye estas opciones:
- **Git Profile** (perfil de autor de Git): obligatorio. Seleccione un perfil de Git guardado y válido; se incluirá en el prompt de la IA como autor de este commit. Si no hay ningún perfil válido, primero cree uno en [Configuración de Git](/es-ES/user-guide/settings#git).
- **Target branch strategy** (estrategia de rama de destino): continuar en la rama actual o crear una rama nueva a partir de ella. La rama nueva puede usar el nombre que escriba (si ese nombre ya existe, el botón de confirmación queda deshabilitado y aparece el aviso «El nombre de la rama ya existe, elija otro») o un nombre en kebab-case que genere la IA a partir de los cambios.
- **Push to remote after commit** (enviar al remoto tras el commit): opcional. En la rama actual se hace una comprobación de avance rápido (fast-forward); en una rama nueva se intenta la primera publicación y se configura la rama upstream.
- **Git Pull --rebase Before Push** (Pull --rebase antes de enviar): requiere que el envío esté activado. Solo se aplica a «Mantener la rama actual»; si elige una rama nueva, no se ejecuta.
- **Signed-off-by** (solo esta ejecución): si lo activa, esta ejecución genera la línea estándar Signed-off-by de Git según el perfil de Git seleccionado. El valor predeterminado se configura en Configuración de Git; este interruptor solo afecta a esta ejecución.
- **Co-Authored-By**: forma de atribución de esta ejecución; véase más abajo [Atribución por ejecución](#atribución-por-ejecución).
- **Execution Assignee** (Agent de Ejecución): permite asignar un Agent a esta ejecución; si no indica ninguno, se usa el ejecutor de reserva actual de Super Commit.
- **Confirm and Start Processing** (confirmar e iniciar el procesamiento): tras confirmar, la tarea continúa en segundo plano y puede cerrar el cajón para seguir trabajando.

La primera vez, se recomienda confirmar el alcance de los repositorios, la rama de destino y las opciones de envío antes de iniciar el procesamiento.

### Ver el resultado

Tras confirmar, la tarea se ejecuta en segundo plano. La barra superior de la pestaña Git muestra el progreso de la comprobación del repositorio y del inicio de la tarea. Cuando la tarea termina, el commit ya está creado y puede revisar el resultado de una de las formas siguientes.

**Nota**: Super Commit ejecuta automáticamente el comando de commit de Git; no necesita ejecutar manualmente ningún `git commit`. Si quiere revisar el resultado, puede:

1. Consultar el historial de commits generado en la pestaña Git
2. Usar `git log` en la terminal para ver los detalles del commit
3. Usar `git show <commit-hash>` para ver el contenido completo de un commit

## Funcionamiento detallado

### Lógica de análisis de la IA

Super Commit analiza los cambios de código en los siguientes pasos:

1. **Leer los cambios del espacio de trabajo**: el sistema recopila todos los archivos modificados, añadidos y eliminados
2. **Analizar el contenido de los archivos**: la IA comprende en detalle el cambio de cada archivo
3. **Identificar la relación entre cambios**: según el contenido y las rutas de los archivos, determina qué cambios deben agruparse
4. **Generar la estructura de commits**: agrupa los cambios en varios commits lógicos, cada uno correspondiente a una funcionalidad o corrección independiente
5. **Redactar el mensaje de commit**: escribe para cada commit una descripción clara según Conventional Commits

### Formato del mensaje de commit

Los mensajes generados por la IA siguen la especificación Conventional Commits, con este formato:

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**: tipo de commit (por ejemplo, feat, fix, docs, style, refactor, test, chore)
- **scope**: ámbito afectado (opcional)
- **subject**: descripción breve del cambio
- **body**: explicación detallada del cambio (opcional)
- **footer**: descripción de cambios incompatibles o issues relacionados (opcional)

Ejemplo:
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### Compatibilidad con subrepositorios

En proyectos gestionados con MonoSpecs, Super Commit puede:

1. **Leer .hagicode/monospecs.yaml**: identifica automáticamente todos los subrepositorios configurados en el proyecto
2. **Asociar las rutas de los archivos**: relaciona cada archivo modificado con su subrepositorio
3. **Agrupar por repositorio**: agrupa los cambios según su subrepositorio, de modo que cada commit contenga solo cambios de un único repositorio
4. **Confirmar por separado**: crea un commit independiente en cada subrepositorio, manteniendo la independencia del historial de cada uno

Cada subrepositorio lo procesa una sesión independiente, cuyo título empieza por `ACC ·`. Dentro de un mismo repositorio, la IA puede dividir los cambios en varios commits.

Por ejemplo, si sus cambios afectan a los subrepositorios `repos/frontend` y `repos/backend`, la IA:

- Analiza los cambios del frontend y genera un commit para `repos/frontend`
- Analiza los cambios del backend y genera un commit para `repos/backend`
- Verifica que los mensajes de ambos repositorios reflejen con precisión los cambios de cada uno

### Envío y Pull --rebase

La opción **Push to remote after commit** del cajón de confirmación decide si se envía al remoto tras el commit:

- **Rama actual**: antes de enviar se hace una comprobación de avance rápido (fast-forward). Si la rama remota ya va por delante, la comprobación falla y no se envía nada.
- **Rama nueva**: se intenta la primera publicación y se configura la rama upstream.
- **Git Pull --rebase Before Push**: antes de enviar, rebasa la rama actual sobre su rama upstream. Requiere que el envío esté activado y solo se aplica a «Mantener la rama actual».

En los ajustes de Git, **Push to remote after commit** viene desactivado por defecto, y **Git Pull --rebase Before Push** viene activado por defecto, pero solo tiene efecto cuando el envío está activado. Así que, por defecto, Super Commit solo crea el commit local y no envía nada.

Los botones **Push**, **Pull** y **Rebase Upstream** de la pestaña Git también permiten ejecutar estas operaciones por separado. Antes de hacer rebase, el espacio de trabajo debe estar limpio. Si surge un conflicto durante **Rebase Upstream**, HagiCode cancela el rebase y restaura el repositorio. El **Pull --rebase** de Super Commit funciona de otra manera: cuando el rebase falla, esa ejecución no envía nada, el resultado indica que el envío se omitió y muestra el mensaje de error de Git. Super Commit **no** cancela el rebase, así que el repositorio puede quedarse con un rebase en curso. Resuelva el conflicto en una terminal o ejecute `git rebase --abort`. Para el flujo completo de la pestaña Git, consulte [Panel de Git](/es-ES/user-guide/git).

### Atribución por ejecución

Super Commit añade una etiqueta `Co-Authored-By` a cada commit generado. La opción **Co-Authored-By** del cajón de confirmación permite elegir temporalmente la forma de atribución para esta ejecución:

| Forma | Efecto |
| --- | --- |
| **Default** (predeterminada) | Usa la atribución de la configuración, según las reglas de resolución indicadas más abajo. |
| **Custom** (personalizada) | Esta ejecución usa el nombre y el correo que usted indique, sin modificar ninguna configuración. |
| **None** (ninguna) | Los commits de esta ejecución no llevan la etiqueta `Co-Authored-By`. |

Para editar Co-Authored-By es necesario activar el complemento Turbo Engine. Si no está activado, esta opción no se puede editar en la ejecución actual, y las opciones predeterminadas de la configuración de Git tampoco se pueden editar.

### Etiqueta Co-Authored-By

Super Commit añade a cada commit generado la etiqueta `Co-Authored-By` vigente. El commit interactivo de Git y el prompt de archivado de OpenSpec v1 reutilizan el mismo conjunto de reglas de resolución, por lo que el equipo solo necesita mantener una única convención de configuración.

El orden de prioridad es fijo:

1. **Configuración a nivel de proyecto**: la configuración local de Git del repositorio actual (`git config --local`)
2. **Configuración a nivel global**: la configuración global de Git del usuario actual (`git config --global`)
3. **Valor predeterminado integrado**: `Hagicode <noreply@hagicode.com>`

Si un nivel no tiene `name` o `email`, o si el correo no es válido, el sistema pasa directamente al nivel siguiente y no genera una etiqueta mal formada.

El formato predeterminado es:

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

Si desea sustituir la atribución predeterminada en el repositorio actual, ejecute en la raíz del repositorio:

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

Si quiere establecer un valor predeterminado común para todos los repositorios, ejecute:

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

Una vez aplicada la configuración, la etiqueta generada será:

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

Esta etiqueta sirve para:
- **Identificar a los colaboradores**: indica claramente que la IA participó en este commit
- **Cumplir la norma**: se ajusta al estándar de Git para indicar colaboradores en proyectos colaborativos
- **Trazabilidad de versiones**: facilita seguir la versión del contenido generado por la IA
- **Declaración de derechos**: en algunos proyectos de código abierto ayuda a cumplir los requisitos de declaración de contribuciones

Notas adicionales:
- Si el mensaje del commit ya incluye el mismo `Co-Authored-By` resuelto en ese momento, el sistema no lo añade de nuevo
- Si el mensaje ya contiene el `Co-Authored-By` de otros colaboradores, la atribución de la IA se sigue añadiendo
- Se recomienda que el equipo acuerde primero la atribución a nivel de repositorio y use la configuración personal global solo como valor de reserva, para evitar que en un mismo repositorio coexistan reglas en conflicto

### Línea final Signed-off-by

El interruptor **Signed-off-by** del cajón de confirmación añade a esta ejecución la línea final `Signed-off-by` estándar de Git, con el contenido del perfil de Git seleccionado. Es independiente de `Co-Authored-By`, y ambas pueden aparecer a la vez en el mismo mensaje de commit.

### Ejecutar en un Vault

En el panel de detalles de un [Vault](/es-ES/user-guide/vault) hay un botón **Super Commit**. Al pulsarlo se abre primero el cajón de confirmación; después de confirmar, crea para ese Vault una sesión con un título que empieza por `ACC ·` y ejecuta el commit en ella.

### Línea de comandos: hagi commit

Si no quiere abrir la interfaz de HagiCode, o si los scripts y los Agent gestionan los commits, puede usar el comando `hagi commit`. Realiza el mismo trabajo de Git que Super Commit, pero no crea una sesión de Super Commit:

| Comando | Función |
| --- | --- |
| `hagi commit plan` | Solo lectura. Lista los cambios sin confirmar, las agrupaciones sugeridas, el estilo de los commits recientes y la información de la rama. No llama al backend ni modifica el repositorio. |
| `hagi commit apply --commits <file\|->` | Crea los commits a partir de un plan de commits en JSON proporcionado por quien hace la llamada: valida el plan, crea la rama si hace falta, confirma grupo a grupo según el plan y envía al remoto si es necesario. Admite `--dry-run` para solo validar. |
| `hagi commit auto` | Mediante una sola llamada de IA del backend, realiza la agrupación y redacta los mensajes de commit, y después ejecuta las mismas comprobaciones y operaciones de Git que `apply`. Requiere que el backend admita la interfaz de plan de commits. |

Los resultados de `apply` y `auto` se muestran como un bloque de resultado de Super Commit. Cuando el resultado es `## Commits Incomplete` (commits incompletos), el código de salida es 30. Las opciones `--need-push` y `--pull-rebase` de `apply`, así como `--target-branch-mode` y `--target-branch-name`, corresponden respectivamente a las opciones de envío, Pull --rebase y rama de destino descritas más arriba.

## Notas

### Limitaciones de uso

La función Super Commit tiene las siguientes limitaciones:

1. **Dependencia de la red**: necesita conexión con el servicio de IA; asegúrese de tener una conexión estable
2. **Tamaño de los archivos**: con archivos muy grandes o un gran volumen de cambios, el procesamiento puede tardar más
3. **Lógica compleja**: con cambios de lógica de negocio muy complejos, la IA puede no llegar a comprender del todo el contexto
4. **Git Profile**: antes de empezar se necesita al menos un Git Profile válido; de lo contrario, el botón de confirmar no está disponible
5. **Estado del repositorio**: Super Commit procesa los cambios sin confirmar del repositorio seleccionado, incluidos los archivos preparados y los no preparados. La agrupación la decide la IA. Los archivos que la IA no asigne a ningún grupo no se confirman y permanecen en el espacio de trabajo; cuando el agente confirma con `hagi commit apply`, el resultado muestra `## Commits Incomplete` y termina con el código de salida 30. Añada `--allow-partial` solo si está seguro de que esos archivos no deben confirmarse. Entonces solo aparecen listados en el resultado y ya no cuentan como pendientes
6. **Comprobación de contenido sensible**: Super Commit indica al agente que haga el commit con `hagi commit`, y esa vía revisa el contenido que se va a confirmar. Por defecto, una clave privada, un token con formato conocido o un archivo `.env` con valores bloquean el commit, y un valor que parece una asignación de secreto solo genera una advertencia. Para dejar pasar un hallazgo después de confirmar que es seguro, use `hagi commit apply --allow <id>`, donde el id tiene la forma `<regla>:<ruta>` y se copia del campo `findings` de `hagi commit plan --json`. `--allow` solo deja pasar ese hallazgo; si el id no coincide con ningún hallazgo del plan, el comando muestra un error. Un repositorio también puede cambiar o desactivar reglas en `.hagicode/git.yaml`. Las comprobaciones no reconocen todas las credenciales, y no se aplican si el agente ignora la instrucción y ejecuta comandos de Git por su cuenta. Revise usted mismo los cambios antes de enviarlos.

### Escenarios no recomendados

En los siguientes casos conviene hacer el commit manualmente en lugar de usar la función de IA:

1. **Cambios sensibles**: cambios críticos relacionados con seguridad, privacidad o cumplimiento normativo
2. **Se necesita una explicación detallada**: cuando el mensaje de commit requiere una descripción especialmente detallada o vincular varios issues
3. **Correcciones urgentes**: cuando hay que corregir un error con rapidez y no se quiere esperar al procesamiento de la IA
4. **Revisión de código**: si el flujo de revisión del equipo exige un formato concreto de mensaje de commit
5. **Riesgo de reversión**: si no quiere que la IA haga el commit automáticamente y necesita conservar los cambios sin confirmar para poder revertirlos

### Buenas prácticas

Para obtener el mejor resultado con Super Commit, se recomienda seguir estas prácticas:

1. **Mantener los cambios centrados**: en cada commit, procure que los cambios estén relacionados y no mezcle modificaciones sin relación
2. **Comentarios de código claros**: añada comentarios en el código clave para que la IA entienda su intención
3. **Nombres de archivo adecuados**: use convenciones de nombres claras para que la IA identifique fácilmente la función de cada archivo
4. **Revisar periódicamente**: revise con regularidad los mensajes de commit generados por la IA y ajústelos cuando sea necesario
5. **Combinar con el commit manual**: en los commits de hitos importantes, considere escribir el mensaje a mano

### Recomendaciones para obtener mejores resultados

- **Lotes pequeños**: use la función de IA cuando el volumen de cambios sea moderado; si es grande, divídalo en varias tandas
- **Commit oportuno**: haga commit al terminar cada unidad funcional, para evitar que se acumulen cambios
- **Nombres descriptivos para las variables**: los nombres claros de variables y funciones ayudan a la IA a entender la intención del código
- **Comentarios necesarios**: en la lógica de negocio compleja, los comentarios ayudan a la IA a comprenderla mejor

## Preguntas frecuentes

### FAQ

**P: ¿Super Commit modifica mi código?**

R: No modifica el contenido de los archivos. Lee los cambios, genera el mensaje de commit y crea el commit; si ha marcado la opción de enviar, también envía al remoto.

**P: ¿Se puede modificar el mensaje de commit generado?**

R: Sí. Una vez creado el commit por la IA, puede modificar el mensaje con `git commit --amend` o `git rebase`.

**P: ¿Usar Super Commit tiene coste?**

R: Modificar Co-Authored-By requiere activar el complemento Turbo Engine, tanto en la opción de una sola ejecución como en las opciones predeterminadas de la configuración de Git. Las demás opciones se rigen por lo que indique la interfaz.

**P: ¿Qué hace falta preparar para el primer uso?**

R: Asegúrese de haber añadido el proyecto a HagiCode, de haber creado al menos un Git Profile en [Configuración de Git](/es-ES/user-guide/settings#git) y de que el repositorio tenga cambios sin confirmar.

**P: ¿Cuánto tarda en procesarse una gran cantidad de cambios?**

R: Depende del número de cambios y de la red. En general, los cambios habituales se completan en unos segundos o decenas de segundos.

**P: ¿Qué hago si el mensaje de commit generado por la IA no es preciso?**

R: Puede modificar el mensaje manualmente o, antes del siguiente uso, optimizar los nombres y comentarios del código para que la IA lo entienda mejor.

**P: ¿Puedo usar Super Commit con archivos preparados?**

R: Sí. La IA analiza tanto los cambios preparados como los no preparados; se recomienda preparar antes los archivos relacionados para obtener una agrupación más precisa.

### Solución de problemas

**Problema: al hacer clic en el botón no pasa nada**

- El botón **Super Commit** no está disponible y muestra «Super Commit necesita cambios sin confirmar en este repositorio.»: el repositorio seleccionado no tiene cambios sin confirmar, así que Super Commit no se inicia.
- Aparece *the repository status could not be read* (no se pudo leer el estado del repositorio): compruebe que la ruta del repositorio existe y que es un repositorio Git válido.
- El botón de confirmar del cajón no está disponible: cree o repare el Git Profile en [Configuración de Git](/es-ES/user-guide/settings#git).

**Problema: el procesamiento tarda demasiado**

- Revise el número y el tamaño de los archivos modificados
- Compruebe que la conexión de red es estable
- La tarea se ejecuta en segundo plano y puede cerrar el cajón para seguir trabajando; si hay muchos cambios, conviene dividir el commit en varias tandas

**Problema: aparece un aviso que pide crear un Git Profile**

- Cree al menos un Git Profile en [Configuración de Git](/es-ES/user-guide/settings#git) y compruebe que no esté en estado *Needs attention* (requiere atención).

**Problema: no aparece la etiqueta Co-Authored-By después del commit**

- Use `git log --format=full` para ver el mensaje de commit completo
- Confirme que el commit lo generó la función de IA
- Los commits modificados a mano no incluyen esta etiqueta
- Si la configuración a nivel de proyecto no es válida, el sistema vuelve automáticamente a la configuración global o a la atribución predeterminada
