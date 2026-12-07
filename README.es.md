<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenReaction

Encuentra el GIF o la imagen de reacción perfecta rápidamente, guarda tus favoritos y pégalo en Discord. Para Windows y Linux.

Gratis y de código abierto. Las descargas se crean a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Verificarlo por ti mismo](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se agradecen las correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la app misma (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre indica el modo de vista previa en el que se tomaron). No hay captura de pantalla de los resultados de búsqueda a propósito: mostrarían imágenes de otras personas.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Start setup** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Skip the start setup** (Omitir la configuración inicial) deja todo como está, y Settings → Start setup → **Run the start setup again** (Ejecutar la configuración inicial de nuevo) lo muestra de nuevo. **Ask before quitting** (Preguntar antes de salir) (Settings, off) hace que la X y Salir pregunten primero.

## Lo que hace

- **Busca con tus propias palabras** ("sorprendido pikachu", "yo cuando la compilación finalmente pasa"), para GIFs, imágenes o ambos.
- **Fuentes que eliges:** **Tenor**, **la web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs), y **Klipy** o **GIPHY** con tu propia clave gratuita. **Ninguna está activada al principio**: selecciónalas en *Settings → Sources* (L1).
- **Búsqueda segura:** los resultados para adultos se mantienen fuera a menos que actives *Mostrar resultados para adultos* (desactivado).
- **Claude (opcional, desactivado):** con tu propia clave API de Claude, Claude convierte lo que describes en las búsquedas y nombres de memes correctos, luego revisa los candidatos y coloca las coincidencias reales primero. Tú pagas a Anthropic por ello, por búsqueda. Sus respuestas se guardan durante una semana en este dispositivo, por lo que la misma búsqueda de nuevo no cuesta nada (*Olvidar las respuestas guardadas de Claude* las borra).
- **La IA permanece fuera de la vista hasta que la quieras.** Settings → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA aparece en ningún lugar de la aplicación, todos los ajustes de IA están desactivados y nada se envía a una IA.
- **Luego:** **Copiar para Discord** coloca el archivo en sí en el portapapeles (Ctrl+V en Discord lo sube, aún animado; en Linux esto necesita `wl-clipboard` o `xclip`, de lo contrario se copia su enlace y la aplicación lo indica). **Guardar** la imagen, mantenerla en **Favoritos** (✕ elimina una), o **Copiar enlace**.
- **Recordar mis búsquedas (opcional, desactivado):** tus últimas búsquedas debajo de la barra de búsqueda, solo en este dispositivo (✕ olvida una, Borrar todo las olvida todas). Desactivado: nada se guarda después de una búsqueda. Desactivarlo pregunta si quieres olvidar las búsquedas guardadas.
- **Reproducir GIFs en los resultados (opcional, desactivado):** desactivado, los resultados son imágenes fijas hasta que apuntas a uno (menos datos). Un GIF o imagen que no se puede cargar dice *No se pudo cargar*.
- **Actualizaciones:** *Buscar actualizaciones* (el botón en la parte superior). *Buscar actualizaciones cuando se abra la aplicación* e *Instalar inmediatamente cuando presione Buscar actualizaciones* (Settings → Updates) son opcionales (desactivados).
- **Tu apariencia:** Temas claro, oscuro y AMOLED, tamaño de texto, opciones de bandeja del sistema y *Iniciar con Windows* (Linux: *Iniciar cuando inicie sesión*), todo desactivado. En Linux, el icono de la bandeja del sistema necesita soporte para AppIndicator (en GNOME, una extensión).

**Todo comienza desactivado.** Cada fuente y cada interruptor en Settings está desactivado la primera vez que lo abres, y la aplicación no se conecta a Internet hasta que inicias una búsqueda o presionas *Buscar actualizaciones* (L2). El tema sigue la configuración de claro/oscuro de tu dispositivo hasta que eliges uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenReaction.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows podría mostrar *"Windows protegió tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo realmente se compiló a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenReaction.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenReaction.AppImage`.
3. Ábrelo. No hay nada que instalar, ni se requieren derechos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o posterior: `sudo apt install libfuse2t64`).

No hay versión de Android todavía. O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una vez que lo liste.

El .exe y el AppImage se ejecutan desde cualquier carpeta que los pongas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (consulta [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Donde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (su configuración, Favoritos, las respuestas guardadas de Claude, tus claves si las añades; tus búsquedas solo si activas esa opción), `Files` (lo que guardas, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenReaction`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tus claves de Claude, Klipy y GIPHY) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, por lo que tendrás que volver a introducirla la próxima vez).
  Una clave que una versión anterior guardaba en texto plano se encripta la primera vez que se lee.

**Settings → Change…** (Cambiar…) elige otra carpeta; **Use the default** (Usar la predeterminada) vuelve a la anterior. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve desde una carpeta que hayas elegido (solo desde su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** (Carpeta de esta app) → **Open** (Abrir) muestra dónde está la app.

## Lo que afecta en tu PC

### Windows
| | |
|---|---|
| **Reads** | Nada de tu sistema fuera de su propia configuración. |
| **Notes from aGoldenHub** | Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Force close** (la copia abierta entonces se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (aparece en primer plano). La app borra la nota y no lee nada de ella; también borra una sobrante al iniciarse. Nada se envía en línea. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (configuración, Favoritos, tus claves si las añades, respuestas guardadas de Claude; tus búsquedas solo si activas esa opción) y lo que guardas en `C:\Users\<you>\aGolden\aGoldenReaction\Files` (o la carpeta que elijas). Mientras una actualización que elijas se instala: el nuevo `.exe` junto al antiguo, intercambiado en su lugar. |
| **Changes to Windows** | Solo si activas *Start with Windows*: una entrada en la lista de inicio de tu usuario (Task Manager → Startup apps), eliminada cuando lo desactivas. |
| **Administrator rights** | Nunca se solicita. |

### Linux
| | |
|---|---|
| **Lee** | Nada de tu sistema fuera de su propia configuración. |
| **Escribe** | `~/aGolden/aGoldenReaction/Settings` (configuración, Favoritos, tus claves si las añades, respuestas guardadas de Claude; tus búsquedas solo si activas esa opción) y lo que guardes en `~/aGolden/aGoldenReaction/Files` (o la carpeta que elijas). Durante una actualización que elijas: la nueva `.AppImage` se descarga junto a la que estás ejecutando y la reemplaza. |
| **Cambios en tu sistema** | Solo si activas *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, que se elimina al desactivarlo. |
| **Derechos de administrador** | Nunca se solicitan. |

## Lo que envía a través de Internet

**Por sí solo:** nada. Nada se carga de Internet cuando se abre (el corrector ortográfico está desactivado). Solo comprueba si hay actualizaciones cuando presionas *Buscar actualizaciones*, o cada vez que se abre si activas *Comprobar actualizaciones al abrir la aplicación*. Nunca se instala solo: presionas Actualizar, a menos que actives *Instalar inmediatamente cuando presione Buscar actualizaciones* (entonces una comprobación que inicias instala lo que encuentra).

Todo lo demás ocurre solo cuando usas la función:

- **Una búsqueda** (solo cuando la inicias): **tus palabras** van a las fuentes que activaste: `tenor.com` (su página de búsqueda), `www.bing.com` (Bing Imágenes), `www.reddit.com`, `api.klipy.com` (con tu clave de Klipy), `api.giphy.com` (con tu clave de GIPHY). Los GIFs y las imágenes que responden se cargan desde donde están. Esos sitios ven tu dirección IP, como en cualquier búsqueda. Las solicitudes a Reddit dicen que provienen de aGoldenReaction; los demás usan un nombre de navegador normal.
- **Claude (opcional, desactivado):** solo si lo activas y agregas tu clave: tus palabras y fotogramas estáticos pequeños de hasta 40 candidatos van a `api.anthropic.com`.
- **Copiar para Discord / Guardar:** descarga ese GIF o imagen desde donde esté.
- **Comprobaciones de actualización:** `github.com`: donde apunta la dirección del "último lanzamiento" de este repositorio (es decir, la última versión), y el enlace de descarga sin formato del archivo cuando presionas Actualizar. GitHub no cuenta ninguno de los dos dentro de su límite por hora; si alguna vez dice "demasiados", la aplicación te indica cuándo volver a intentarlo.
- **Abrir la página:** la abre en tu navegador, solo cuando haces clic en ella.

- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al principio) agrega una barra que los recorre. Ambos son enlaces simples: nada se carga ni se envía hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, ni anuncios, ni análisis y ni servidor de registro. Una clave de API de Claude, si agregas una, permanece en tu dispositivo y solo va a `api.anthropic.com` (cada búsqueda cuesta un poco en tu propia cuenta de Consola de Claude).

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir de…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **The code:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Built by GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Signed attestations:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran tus Favoritos, tus claves y tus búsquedas recordadas, junto con su configuración. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los archivos que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste tú siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenReaction.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenReaction`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero.

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenReaction.AppImage`, luego `~/aGolden/aGoldenReaction`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la app de llavero de tu escritorio.

## Notes

- Windows 10 / 11 (64-bit) y Linux (64-bit). No hay versión para Android todavía.
- Las fuentes tienen sus propios términos de uso; la app abre sus páginas de búsqueda normales (o su API con tu propia clave), de la misma manera que tú lo harías. Un sitio que cambie sus páginas puede dejar de funcionar esa fuente hasta que la app se actualice.
- Las claves que añades (Claude, Klipy, GIPHY) permanecen en tu dispositivo y solo se envían a su propio servicio.
- Un proyecto personal, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abrir un problema](../../issues/new/choose) (evita incluir datos personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md).

## Qué ha cambiado

Consulta [CHANGELOG.md](CHANGELOG.md). Cada lanzamiento también enumera los archivos modificados desde el anterior, con un enlace a la comparación línea por línea.

## Licence

[MIT](LICENSE).

## About

Encuentra GIFs y fotos de reacción rápidamente, guarda tus favoritos y pégalos en Discord. Windows y Linux. Sin cuenta, sin seguimiento.
