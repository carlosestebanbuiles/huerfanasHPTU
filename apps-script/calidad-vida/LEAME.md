# Captura del EQ-5D (calidad de vida)

Aplicación web de Apps Script para que el gestor aplique el EQ-5D en una tableta. Las respuestas se guardan en una hoja del Drive institucional; nada pasa por GitHub ni por el portal.

## Instalación (una vez, con la cuenta @hptu.org.co)

1. En el Drive del hospital, crear una hoja de cálculo nueva llamada **Calidad de vida · EQ-5D**. Compartirla solo con el equipo del programa.
2. En esa hoja: **Extensiones → Apps Script**. Nombrar el proyecto «Captura EQ-5D».
3. En el editor:
   - Reemplazar el contenido de `Código.gs` por `CalidadVida.gs`.
   - Crear un archivo HTML llamado exactamente `CalidadVida` y pegar `CalidadVida.html`.
   - En **Configuración del proyecto** (engranaje), activar «Mostrar el archivo de manifiesto appsscript.json». Volver al editor y reemplazar `appsscript.json` por el de esta carpeta.
4. Guardar. En el selector de funciones elegir **configurar** y pulsar **Ejecutar**. Aceptar los permisos. Se crean las pestañas REGISTRO, TEXTOS, AUTORIZADOS y AJUSTES.
5. **TEXTOS:** abrir la pestaña TEXTOS y usar **Archivo → Importar → Subir** con el archivo `TEXTOS.csv` (lo genera Claude a partir de los archivos digitales de EuroQol de la carpeta QoL; no está en el repositorio porque es material licenciado). Elegir **Reemplazar la hoja actual**. Mientras falten textos de una versión, la aplicación no la deja usar.
   - Versiones: `5L` (autodiligenciado), `5L-ENTREV` (lo aplica el entrevistador), `5L-PROXY` (cuidador de un adulto), `Y3L` y `Y3L-PROXY` (niños). El EQ-5D-Y-5L no tiene versión en español para Colombia: los niños responden el EQ-5D-Y-3L (o su proxy).
   - Las claves son las de la columna B de los archivos de EuroQol (MOBILITY, MB1…, VAS Line 1…). En las versiones proxy, el marcador «(escriba el nombre de la persona…)» se reemplaza en pantalla por el nombre que escribe el gestor, que no se guarda.
6. **AUTORIZADOS:** agregar el correo de cada gestor.
7. **AJUSTES:** para buscar a la persona en la cohorte, pegar en `COHORTE_ID` el ID de la hoja Consolidado (el mismo que usa la Consulta). La cuenta que implementa debe poder leerla. Se busca por la columna `COHORTE_COL_ID` (por defecto `Documento`) y se leen las enfermedades #1 a #4 y la fecha de nacimiento.
   - **EQUIVALENCIAS:** relaciona los nombres de enfermedad de la cohorte con las 16 del programa, para preseleccionar la enfermedad. Se puede ajustar.
   - El momento se sugiere solo: «Primera medición» si la persona no tiene aplicaciones previas y «Anual» si ya tiene.
8. **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: *Yo*. Quién tiene acceso: *Cualquier usuario de hptu.org.co*. Copiar la URL.
9. Pasar la URL para ponerla en `assets/config.js` (`CALIDAD_URL`) del portal.

## Permisos que pide

- Ver y editar **solo esta hoja** (`spreadsheets.currentonly`).
- Leer hojas de cálculo (`spreadsheets.readonly`), para verificar la historia clínica en la cohorte sin poder modificarla.
- Ver el correo de quien entra (`userinfo.email`), para el control de acceso y la columna «Gestor».

## Qué guarda (pestaña REGISTRO)

Fecha y hora, gestor, identificación, enfermedad del programa, enfermedad según la cohorte, edad, momento (ingreso, anual, otro), versión, modo de aplicación, quién responde, autorización de datos, nivel (1 a 5) de cada dimensión, perfil de 5 dígitos, EVA (0 a 100), duración en segundos, observaciones e identificador único.

El índice de utilidad no se calcula en la aplicación: se calcula en el análisis con el conjunto de valores que se defina.

## Antes de usarla con pacientes

- Enviar a EuroQol las capturas de pantalla de la versión electrónica, si su licencia lo exige.
- Hacer una prueba con una historia clínica ficticia y borrar la fila de REGISTRO después.

## Encuesta de experiencia (CG-CAHPS 3.1)

- Va en el archivo **Cahps.gs** (preguntas en español de la AHRQ, de dominio público). En el editor: **+ → Script**, nombre `Cahps`, pegar el contenido.
- `configurar` crea las pestañas **CAHPS_ADULTOS** y **CAHPS_NINOS**: una fila por encuesta, ligada a REGISTRO por **Id aplicación** (no lleva documento). Columnas con la numeración original del CAHPS, P1…P32 (adultos) y P1…P40 (niños), sin las preguntas de origen hispano y raza (adultos 28-29, niños 32-33), que se quitaron con el código de respuesta del cuestionario; las preguntas de selección múltiple guardan los códigos separados por `;`; las que el salto omitió quedan vacías.
- Frecuencia: cada `CAHPS_MESES` (6). Al buscar la identificación, la casilla queda marcada si no hay un CAHPS en ese plazo (REGISTRO tiene la columna CAHPS: Completa/Incompleta).
- En AJUSTES: `CAHPS_ACTIVO` (Sí/No, valor inicial de la casilla), `CAHPS_EDAD_ADULTO` (18: menores reciben la versión de niños) y `CAHPS_PROFESIONAL` (el nombre que aparece en la pregunta 1; el gestor lo puede cambiar en cada aplicación).
- Proteja las pestañas CAHPS para que solo las vea el equipo de análisis si quiere mantener la promesa de confidencialidad frente a los gestores.

## Actualizar una instalación existente

1. Pegar los archivos nuevos y guardar.
2. Ejecutar **configurar** otra vez: no borra datos; actualiza los títulos de REGISTRO, agrega las claves nuevas de AJUSTES y crea las pestañas que falten.
3. **Implementar → Gestionar implementaciones → lápiz → Nueva versión → Implementar.** La URL no cambia.
