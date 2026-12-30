<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Encuentra rápidamente el GIF o la imagen de reacción adecuado, guarda tus favoritos y pégalo en Discord. Para Windows y Linux.

Gratis y de código abierto. Las descargas se generan a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Verificarlo tú mismo](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, o en inglés en caso contrario. **Ajustes → Language** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Buscar"></a><br><b>Buscar</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Ajustes (todo desactivado)"></a><br><b>Ajustes (todo desactivado)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). No hay ninguna captura de pantalla de los resultados de búsqueda a propósito: mostrarían las fotos de otras personas.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Inicio de configuración** recorre los ajustes: un camino de pasos por los que puedes saltar, con los ajustes de cada paso como tarjetas grandes, mostrando lo que has cambiado y **Deshacer** al lado, con Atrás y Siguiente siempre a la vista. Nada cambia a menos que lo cambies; **Omitir el inicio de configuración** deja todo como está, y Ajustes → Inicio de configuración → **Ejecutar el inicio de configuración de nuevo** lo muestra de nuevo. **Traer ajustes de otra aplicación aGolden** (desactivado al principio, mostrado solo cuando otra aplicación aGolden en este ordenador ha guardado su apariencia) copia el tema, el idioma, la barra aGoldenHub y los interruptores de Ventana de esa aplicación; nada sale del ordenador. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

Para buscar, activa al menos una fuente (**Ajustes → Fuentes**) e **Internet** (**Ajustes → AI/Internet**): ambas empiezan desactivadas.

## Qué hace

- **Busca con tus propias palabras** ("surprised pikachu", "me when the build finally passes"), para GIFs, imágenes o ambos.
- **Fuentes que eliges:** **Tenor**, **la web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) y **Klipy** o **GIPHY** con tu propia clave gratuita. **Ninguna está activada al principio**: elígelas en *Ajustes → Fuentes*.
- **Mi carpeta (opcional, desactivado):** una carpeta con tus propias imágenes y GIFs de reacciones (Ajustes → Fuentes, tres niveles de profundidad). Las que coincidan con tus palabras aparecen bajo *De mi carpeta*. Nada de lo que contiene se modifica ni se envía a ningún lugar.
- **Búsqueda segura:** los resultados para adultos se mantienen fuera a menos que actives *Mostrar resultados para adultos* (desactivado).
- **Internet (Ajustes → AI/Internet, desactivado al principio):** mientras esté desactivado, nada en la app se conecta a internet, excepto las comprobaciones de actualización (que tienen sus propios interruptores), por lo que una búsqueda requiere que esté activado. Desactivarlo primero muestra qué se detiene.
- **✦ Búsqueda con IA (opcional, la IA empieza en Off):** en **Ajustes → AI/Internet → Who answers ✨**, elige **Claude** (tu propia clave), **OpenRouter** (tu propia clave), **Other service** (una dirección y clave compatibles con OpenAI que escribas) o **On this PC (Ollama)** (nada sale de tu ordenador), y luego activa **✦ AI search**. La IA convierte lo que describes en las búsquedas y nombres de memes adecuados, luego examina los candidatos y pone las coincidencias reales primero, con unas pocas palabras sobre por qué. Con un servicio de pago, pagas a ese servicio, por búsqueda. Se pueden marcar varios: entonces cada búsqueda pregunta cuál responde. Sus respuestas se conservan una semana en este dispositivo, por lo que repetir la misma búsqueda no cuesta nada (*Forget the AI's kept answers* las borra). Mientras la IA esté en Off, no aparece ningún botón ✦ y nada se envía nunca a una IA.
- **Abrir uno** lo muestra junto a los resultados con sus botones: ← → van al anterior o siguiente, Enter lo copia para Discord, y puedes arrastrar la imagen directamente a Discord. **More like this** busca desde su nombre. **Quick moods** (Ajustes → Search, desactivado) añade búsquedas de un solo toque bajo la caja de búsqueda (Yes, No, Laugh, Shocked…).
- **Luego:** **Copiar para Discord** pone el propio archivo en el portapapeles (Ctrl+V en Discord lo sube, aún animado; en Linux esto necesita `wl-clipboard` o `xclip`, de lo contrario se copia su enlace y la app lo indica). **Guárdalo**, mantenlo en **Favorites** (✕ elimina uno) o **Copiar enlace**.
- **Límite de subida de Discord** (Ajustes → Discord: 10, 50 o 500 MB, 10 al principio): un GIF abierto indica si cabe, **Fits Discord** excluye los que se sabe que son demasiado pesados, y **Shrink for Discord** (desactivado) copia la versión más ligera que ofrece el sitio (Tenor, Klipy y GIPHY tienen una), o el enlace si no la hay. La app no recodifica GIFs.
- **Favorites como estantes:** uno por cada colección que crees, con etiquetas y una búsqueda a través de nombres, etiquetas y colecciones. **Count the favorites I use** (Ajustes → Favorites, desactivado) añade los estantes Most used y Recently used; cuenta solo en este dispositivo (*Forget the counts* los borra).
- **Recordar mis búsquedas (opcional, desactivado):** tus últimas búsquedas bajo la caja de búsqueda, solo en este dispositivo (✕ olvida una, Clear all olvida todas). Desactivado: nada se conserva tras una búsqueda. Desactivarlo pregunta si olvidar las conservadas.
- **Reproducir GIFs en los resultados (opcional, desactivado):** desactivado, los resultados son imágenes estáticas hasta que apuntas a una (menos datos). Un GIF o imagen que no se puede cargar dice *Couldn't load*.
- **Actualizaciones:** *Buscar actualizaciones* (el botón de arriba) abre una pantalla con cada paso; lo que está pasando ahora se mantiene arriba. *Buscar actualizaciones al abrir la app*, *Install right away when I press Check for updates* y *Close the update screen by itself* (Ajustes → Updates) son opcionales (desactivados). Una descarga de actualización que se interrumpe, no es un programa, o no cabe en un disco lleno se rechaza e indica por qué.
- **Copia de seguridad (opcional, desactivado):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la app (tus claves solo en una copia bloqueada con contraseña) va a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una llave USB** (copiada cuando se conecta) o **WebDAV / Nextcloud** (solo mientras Internet esté activado), cada cambio, una vez al día o solo cuando presiones. **Lock with a password** cifra la copia (AES-256-GCM, clave desde tu contraseña con scrypt); **Compare** muestra qué cambiaría una copia y **Bring back** la restaura. Las copias se conservan en `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) y en los lugares que elegiste.
- **Registros:** la app mantiene una lista breve de sus propios errores solo en este ordenador (`Settings\logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Reset lo vacía). Nada se envía. **Export my logs** (Ajustes → Logs) guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de este ordenador, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de guardarla.
- **Tu apariencia:** la misma apariencia que las otras apps aGolden: las pestañas como una fila de botones unidos en la fila superior, Ajustes a la derecha. En una ventana ancha, Ajustes es un tablero: cada grupo una tarjeta en 2 o 3 columnas, una búsqueda arriba (también encuentra coincidencias cercanas), Updates y la Danger zone a lo largo de la parte inferior. **Where the app is** muestra el .exe (AppImage) con **Show** y **Move…** (Start with Windows y los accesos directos lo siguen). Temas Light, Dark y AMOLED, tamaño de texto, movimiento (desactivado al principio), opciones de bandeja y *Start with Windows* (Linux: *Start when I sign in*), todo desactivado. En Linux, el icono de bandeja necesita soporte de AppIndicator (en GNOME, una extensión).
- **Texto grande y ventanas estrechas:** el tamaño de texto es el zoom real de la ventana; la fila superior se mantiene en una fila (las cosas propias de la app se acortan primero, luego Check for updates y Settings se convierten en iconos), y las ventanas emergentes, mensajes y Ajustes se mantienen dentro de la ventana.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestaña.

**Todo empieza apagado.** Cada fuente y cada interruptor en Ajustes está apagado la primera vez que lo abres, **Internet** empieza apagado y **Quién responde ✨** empieza en **Apagado**, y la app no se conecta a internet hasta que actives Internet y inicies una búsqueda, o presiones *Buscar actualizaciones*. El tema sigue la configuración de claro / oscuro de tu dispositivo hasta que elijas uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenReaction.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no tiene firma digital (eso cuesta dinero cada año), por lo que Windows puede mostrar *"Windows ha protegido tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo se ha creado realmente a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
> **El archivo de Linux no está disponible por ahora.** El de la versión 1.11 se retiró el 22 de diciembre de 2026 porque uno de unos 70 antivirus lo marcó. Parece una falsa alarma, pero seguirá retirado hasta encontrar y corregir la causa. Los pasos de abajo volverán a funcionar cuando regrese. [Detalles](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Descarga **`aGoldenReaction.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar archivo como programa*, o `chmod +x aGoldenReaction.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan permisos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o más reciente: `sudo apt install libfuse2t64`).

Aún no hay versión para Android. O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una vez que lo liste.

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (sus ajustes, Favoritos, las respuestas guardadas de la IA, tus claves si las añades, cifradas, y `logs` con sus propios errores; tus búsquedas solo si activas esa opción), `Files` (lo que guardas, a menos que elijas otra carpeta), `Backups` (solo si activas Backup) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenReaction`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo). Una clave de Claude de una versión anterior no se transfiere: añádela de nuevo en Ajustes → AI/Internet.
- **Las claves y contraseñas (tus claves de IA, tus claves de Klipy y GIPHY, y las contraseñas de WebDAV y Backup) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la vuelves a introducir la próxima vez).
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.
- **La IA empieza en Off y Internet empieza apagado.** Hasta que elijas una IA en Ajustes → AI/Internet, ningún botón ✦ aparece en ninguna parte de la app y nada se envía nunca a una IA.

**Ajustes → Change…** elige otra carpeta; **Use the default** vuelve a la anterior. Cuando la cambias, la app pregunta si se mueve lo que ya está guardado: nada se mueve desde una carpeta que hayas elegido (solo desde su propia carpeta Files); lo demás en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Ajustes → **This app's folder** → **Open** muestra la carpeta donde guarda todo, y **Where the app is** → **Show** muestra el .exe (AppImage) en sí. **Move…** coloca el .exe (AppImage) en una carpeta que elijas, después de preguntar: Inicio con Windows y tus accesos directos a él lo siguen, la app se reinicia desde allí y la copia antigua se elimina. Nada más se mueve.

## Qué toca en tu PC

### Windows
| | |
|---|---|
| **Reads** | Sus propios ajustes. **My folder**, solo si eliges uno: los nombres y tamaños de las imágenes y GIFs en él (tres niveles de profundidad), y los que coincidan con tus palabras, para mostrarlos. Nada en él se modifica. El **start setup** busca la apariencia guardada (`Settings\look.json`: tema, idioma, barra aGoldenHub, interruptores de ventana) de otras aplicaciones aGolden en `C:\Users\<you>\aGolden`, para ofrecer **Bring settings from another aGolden app**; no se lee nada más de ellas. |
| **Notes from aGoldenHub** | Mientras la aplicación está en ejecución, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Force close** (la copia abierta luego se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (pasa al frente). La aplicación elimina la nota y no lee nada de ella; también elimina una nota restante al iniciar. Nada se envía a internet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (ajustes, Favoritos, tus claves si las agregas, las respuestas guardadas de la IA, su registro de errores en `logs`, y `look.json` con su tema, idioma, barra aGoldenHub e interruptores de ventana para el start setup de otra aplicación aGolden; tus búsquedas solo si lo activas) y lo que guardes en `C:\Users\<you>\aGolden\aGoldenReaction\Files` (o la carpeta que elijas). Copia de seguridad, solo si lo activas: sus copias en `Backups` y en los lugares que elijas. Para **Copiar para Discord** y al arrastrar uno fuera: una copia de ese archivo en tu carpeta temporal (`%TEMP%\aGoldenReaction`), eliminada después de dos días. Mientras se instala una actualización que elijas: el nuevo `.exe` junto al antiguo, reemplazado en su lugar. |
| **Changes to Windows** | Solo si activas *Start with Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), eliminada cuando lo desactivas. Solo si presionas **Move…** (Dónde está la aplicación): tus accesos directos al .exe (Escritorio, menú Inicio, barra de tareas) se apuntan al nuevo lugar. |
| **Administrator rights** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Lee** | Sus propios ajustes. **Mi carpeta**, solo si eliges una (como en Windows). La **configuración inicial** busca la apariencia guardada (`Settings/look.json`) de otras aplicaciones aGolden en `~/aGolden`, para ofrecer **Traer ajustes de otra aplicación aGolden**; no se lee nada más de ellas. |
| **Escribe** | `~/aGolden/aGoldenReaction/Settings` (ajustes, Favoritos, tus claves si las añades, las respuestas guardadas de la IA, su registro de errores en `logs` y `look.json`; tus búsquedas solo si activas esa opción) y lo que guardes en `~/aGolden/aGoldenReaction/Files` (o la carpeta que elijas). Copia de seguridad, solo si la activas: sus copias en `Backups` y en los lugares que elijas. Para **Copiar para Discord** y al arrastrar uno fuera: una copia de ese archivo en la carpeta temporal (`/tmp/aGoldenReaction` en la mayoría de los sistemas), eliminada después de dos días. Mientras se instala una actualización que elijas: el nuevo `.AppImage` se descarga junto al que estás ejecutando y se renombra sobre él. |
| **Cambios en tu sistema** | Solo si activas *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, eliminado cuando lo desactivas (**Mover…** lo apunta al nuevo lugar). |
| **Permisos de administrador** | Nunca se solicitan. |

## Lo que envía por internet

**Por sí solo:** nada. No se carga nada de internet al abrirse (el corrector ortográfico está desactivado). Solo busca actualizaciones cuando pulsas *Buscar actualizaciones*, o cada vez que se abre si activas *Buscar actualizaciones al abrir la app*. Nunca se instala por sí solo: pulsas Actualizar, a menos que actives *Instalar de inmediato al pulsar Buscar actualizaciones* (entonces una comprobación que inicies instala lo que encuentre).

**Internet** (Ajustes → AI/Internet) empieza desactivado: mientras esté desactivado, nada de lo siguiente sale a internet (solo las comprobaciones de actualización, que tienen sus propios interruptores, y una IA **En este PC (Ollama)**, que nunca sale de tu ordenador). Todo lo demás ocurre solo cuando Internet está activado y usas la función:

- **Una búsqueda** (solo cuando la inicias): **tus palabras** van a las fuentes que activaste: `tenor.com` (su página de búsqueda), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (con tu clave de Klipy), `api.giphy.com` (con tu clave de GIPHY). Los GIFs e imágenes con los que responden se cargan desde donde están. Esos sitios ven tu dirección IP, como en cualquier búsqueda. Las peticiones a Reddit indican que vienen de aGoldenReaction; las otras usan un nombre de navegador normal.
- **✦ Búsqueda IA** (solo si eliges una IA en Ajustes → AI/Internet, que empieza en Off, y activas ✦ Búsqueda IA): tus palabras, y pequeños fotogramas estáticos de hasta 40 candidatos, van a la IA que elegiste, con tu clave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Otro servicio:** la dirección que escribiste; **En este PC (Ollama):** `127.0.0.1:11434`, que nunca sale de tu ordenador. Con varias marcadas, cada búsqueda pregunta cuál responde.
- **Copiar para Discord / Guardar / arrastrar uno fuera:** descarga ese GIF o imagen desde donde está (uno abierto se obtiene un momento después de abrirlo, para que pueda arrastrarse). Con **Reducir para Discord** activado, un archivo que supera el límite es la copia más ligera del mismo sitio.
- **WebDAV / Nextcloud**, solo si activaste Copia de seguridad con un lugar WebDAV y Internet está activado: la copia de seguridad, a la dirección que escribiste, con el nombre de usuario y la contraseña que diste.
- **Comprobaciones de actualización:** `github.com`: donde apunta la dirección de "última versión" de este repositorio (esa es la versión más reciente), y el enlace de descarga directa del archivo cuando pulsas Actualizar. GitHub no cuenta ninguna de las dos contra su límite horario; si alguna vez dice "demasiadas", la app te dice la hora para reintentar.
- **Abrir la página:** la abre en tu navegador, solo cuando la haces clic.

- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al inicio) añade una barra que recorre estas aplicaciones. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analítica y no hay servidor de registros: el registro de errores se queda en tu ordenador. Una clave de IA, si añades una, se queda en tu dispositivo y solo se envía al servicio al que pertenece (con una de pago, cada búsqueda tiene un pequeño coste en tu propia cuenta allí).

## Pop-ups y ventanas de comandos

Cada pregunta y mensaje es un propio pop-up de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un
pop-up dentro de la app lo indica primero, explicando qué hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización**, o
**Instalar de inmediato cuando presione Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la
nueva versión en lugar del antiguo .exe, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar**
en la Zona de peligro (finaliza la tarea una vez que la app se ha cerrado).

**Cerrar forzosamente** (se ofrece al abrir una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, un mensaje emergente lo indica y pregunta primero. Solo tras **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

Desactivar **Internet** o establecer la IA en **Off** muestra primero una ventana emergente con todo lo que se detiene en esta aplicación. **Mover…** (Dónde está la aplicación) pregunta primero, mostrando desde dónde a dónde.

La pregunta **¿Salir …?** (que se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla **No volver a preguntar**: si se marca y se pulsa **Salir**, **Preguntar antes de salir** se desactiva, y Ajustes lo vuelve a activar. Ningún otro cuadro de diálogo tiene una casilla así; la Zona de peligro y cualquier acción que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se crea mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 y VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su análisis en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan tus Favoritos, tus claves y tus búsquedas recordadas, junto con sus ajustes y su registro de errores. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y también lo hacen las copias de Backup (`Backups`, y los lugares que elegiste): elimínalos tú mismo si quieres que desaparezcan.

**Desde la app:** Ajustes → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente lo que se va y lo que se queda; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus `Settings` y `bin`, sus accesos directos e inicio con Windows (Linux: al iniciar sesión), luego te indica
  dónde está el .exe (este también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los archivos que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérralo (también desde la bandeja) y elimina `aGoldenReaction.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenReaction`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero.

**Linux:** Ciérralo (también desde la bandeja) y elimina `aGoldenReaction.AppImage`, luego `~/aGolden/aGoldenReaction`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu anillo de claves del sistema permanece allí hasta que la elimines
con la app de anillo de claves de tu escritorio.

## Notas

- Windows 10 / 11 (64 bits) y Linux (64 bits). Aún no hay versión para Android.
- Las fuentes tienen sus propios términos de uso; la app abre sus páginas de búsqueda normales (o su API con tu propia clave), de la misma manera que lo harías tú. Un sitio que cambie sus páginas puede dejar de funcionar esa fuente hasta que la app se actualice.
- Las claves que agregues (tus claves de IA, Klipy, GIPHY) permanecen en tu dispositivo y solo se envían a su propio servicio.
- Un proyecto de afición, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abre un issue](../../issues/new/choose) (no incluyas detalles personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué ha cambiado

Véase [CHANGELOG.md](CHANGELOG.md). Cada versión también enumera los archivos modificados desde la anterior, con un enlace a la comparación línea por línea.

## Licencia

[MIT](LICENSE).

## Acerca de

Busca GIFs e imágenes de reacción rápidamente, guarda favoritos y pégalos en Discord. Windows y Linux. Sin cuenta, sin rastreo.
