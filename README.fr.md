<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenReaction

Trouvez rapidement le GIF ou l'image de réaction parfaite, conservez vos favoris et collez-le dans Discord. Pour Windows et Linux.

Gratuit et open source. Les téléchargements sont créés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérifier par vous-même](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : Anglais, Français, Espagnol, Allemand, Portugais (Brésil), Italien, Néerlandais, Polonais, Russe,
Ukrainien, Turc, Japonais, Coréen, Chinois simplifié et Chinois traditionnel. Tous sauf l'anglais ont été traduits avec un modèle d'IA local puis vérifiés : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, en anglais sinon. **Settings → Language** permet de la modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue étant écrite dans sa propre dénomination. Chaque texte est contenu dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>Les captures d'écran représentent l'interface propre de l'application, créée à partir de ce code (le petit label *Web* à côté de son nom indique le mode de prévisualisation dans lequel elles ont été prises). Il n'y a pas de capture d'écran des résultats de recherche intentionnellement : elles montreraient les images d'autres personnes.</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** passe en revue chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton Fermer et Quitter demandent une confirmation préalable.

## Ce que ça fait

- **Recherchez avec vos propres mots** ("pikachu surpris", "moi quand la compilation réussit enfin"), pour des GIFs, des images ou les deux.
- **Sources que vous choisissez :** **Tenor**, **le web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs), et **Klipy** ou **GIPHY** avec votre propre clé gratuite. **Aucune n'est activée au départ** : sélectionnez-les dans *Paramètres → Sources*.
- **Recherche sécurisée :** les résultats pour adultes restent exclus à moins que vous n'activiez *Afficher les résultats pour adultes* (désactivé).
- **Claude (facultatif, désactivé) :** avec votre propre clé API Claude, Claude transforme votre description en recherches et noms de mèmes pertinents, puis examine les candidats et place les correspondances réelles en premier. Vous payez Anthropic pour cela, par recherche. Ses réponses sont conservées pendant une semaine sur cet appareil, de sorte qu'une recherche identique ne coûte rien (*Oublier les réponses conservées de Claude* les efface).
- **L'IA reste invisible jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités IA** est désactivé au départ : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, tous les paramètres IA sont désactivés et rien n'est jamais envoyé à une IA.
- **Ensuite :** **Copier pour Discord** place le fichier lui-même dans le presse-papiers (Ctrl+V dans Discord le télécharge, toujours animé ; sur Linux, cela nécessite `wl-clipboard` ou `xclip`, sinon son lien est copié et l'application vous l'indique). **Enregistrer** l'image, la conserver dans **Favoris** (✕ en supprime une), ou **Copier le lien**.
- **Mémoriser mes recherches (facultatif, désactivé) :** vos dernières recherches sous la barre de recherche, uniquement sur cet appareil (✕ en oublie une, Tout effacer les oublie toutes). Désactivé : rien n'est conservé après une recherche. La désactivation demande si vous souhaitez oublier celles qui sont conservées.
- **Lire les GIFs dans les résultats (facultatif, désactivé) :** désactivé, les résultats sont des images fixes jusqu'à ce que vous pointiez dessus (moins de données). Un GIF ou une image qui ne peut pas être chargée affiche *Impossible de charger*.
- **Mises à jour :** *Vérifier les mises à jour* (le bouton en haut). *Vérifier les mises à jour à l'ouverture de l'application* et *Installer immédiatement lorsque je clique sur Vérifier les mises à jour* (Paramètres → Mises à jour) sont facultatifs (désactivés).
- **Votre apparence :** Thèmes clair, sombre et AMOLED, taille du texte, options de la barre d'état système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tous désactivés. Sur Linux, l'icône de la barre d'état système nécessite la prise en charge d'AppIndicator (sur GNOME, une extension).

**Tout est désactivé au départ.** Chaque source et chaque interrupteur dans les paramètres est désactivé la première fois que vous l'ouvrez, et l'application ne se connecte pas tant que vous ne commencez pas une recherche ou que vous ne cliquez pas sur *Vérifier les mises à jour*. Le thème suit le paramètre clair/sombre de votre appareil jusqu'à ce que vous en choisissiez un.

## Télécharger et exécuter

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenReaction.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Exécutez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (cela coûte de l'argent chaque année), donc Windows peut afficher *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour être sûr que le fichier est bien construit à partir de ce code, consultez [Vérification par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenReaction.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier comme un programme*, ou `chmod +x aGoldenReaction.AppImage`.
3. Ouvrez-le. Rien à installer, pas de droits administrateur. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes nécessitent FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

Pas de version Android pour le moment. Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) dès qu'il sera listé.

Le fichier .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve est dans
son propre dossier (voir [Où il conserve les choses](#where-it-keeps-things)), jamais à côté.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenReaction` :
  `Settings` (ses paramètres, Favoris, les réponses conservées de Claude, vos clés si vous les ajoutez ; vos recherches uniquement si vous activez cette option), `Files` (ce que vous enregistrez, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, de sorte que chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est le même, dans `~/aGolden/aGoldenReaction`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Migration depuis une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) ;
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (vos clés Claude, Klipy et GIPHY) sont stockées de manière chiffrée:** sous Windows avec la protection propre à votre compte (DPAPI), sous Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc le saisir à nouveau la prochaine fois).
  Une clé stockée en clair dans une version antérieure est chiffrée la première fois qu'elle est lue.

**Settings → Change…** permet de choisir un autre dossier ; **Use the default** permet de revenir en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé à partir d'un dossier que vous avez choisi (uniquement à partir de son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce que cela touche sur votre PC

### Windows
| | |
|---|---|
| **Reads** | Rien de vos données en dehors de ses propres paramètres. |
| **Notes from aGoldenHub** | Pendant l'exécution de l'application, elle recherche environ deux fois par seconde deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez son option **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et ne lit rien de son contenu ; elle supprime également un fichier résiduel au démarrage. Aucune donnée n'est envoyée en ligne. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (paramètres, Favoris, vos clés si vous les ajoutez, les réponses conservées de Claude ; vos recherches uniquement si vous activez cette option) et ce que vous enregistrez dans `C:\Users\<you>\aGolden\aGoldenReaction\Files` (ou le dossier que vous choisissez). Lors d'une mise à jour que vous choisissez : le nouveau `.exe` est placé à côté de l'ancien, puis échangé. |
| **Changes to Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications au démarrage), supprimée lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandé. |

### Linux
| | |
|---|---|
| **Reads** | Rien de vos données en dehors de ses propres paramètres. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (paramètres, Favoris, vos clés si vous les ajoutez, les réponses conservées de Claude ; vos recherches uniquement si vous activez cette option) et ce que vous enregistrez dans `~/aGolden/aGoldenReaction/Files` (ou le dossier que vous choisissez). Lors d'une mise à jour que vous choisissez : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et le remplace. |
| **Changes to your system** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandé. |

## Ce qu'il envoie sur Internet

**Par lui-même :** rien. Rien n'est chargé sur Internet à l'ouverture (le correcteur orthographique est désactivé). Il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour*, ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Il ne s'installe jamais seul : vous appuyez sur Mettre à jour, à moins que vous n'activiez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'elle trouve).

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Une recherche** (uniquement lorsque vous en lancez une) : **vos mots** sont envoyés aux sources que vous avez activées : `tenor.com` (sa page de recherche), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (avec votre clé Klipy), `api.giphy.com` (avec votre clé GIPHY). Les GIFs et les images qu'ils renvoient sont chargés à partir de leur source. Ces sites voient votre adresse IP, comme pour toute recherche. Les requêtes à Reddit indiquent qu'elles proviennent de aGoldenReaction ; les autres utilisent un nom de navigateur normal.
- **Claude (facultatif, désactivé) :** uniquement si vous l'activez et ajoutez votre clé : vos mots, et de petites images fixes d'un maximum de 40 candidats, sont envoyés à `api.anthropic.com`.
- **Copier pour Discord / Enregistrer :** télécharge ce GIF ou cette image unique à partir de sa source.
- **Vérifications de mise à jour :** `github.com` : où pointe l'adresse du « dernier lancement » de ce dépôt (c'est-à-dire la dernière version), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte ni l'un ni l'autre dans sa limite horaire ; s'il indique un jour « trop de requêtes », l'application vous indique l'heure à laquelle réessayer.
- **Ouvrir la page :** l'ouvre dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont
  des liens simples : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyses et pas de serveur de journaux. Une clé API Claude, si vous en ajoutez une, reste sur votre appareil et est envoyée uniquement à `api.anthropic.com` (chaque recherche coûte un peu sur votre propre compte Claude Console).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérification par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[interface de ligne de commande GitHub](https://cli.github.com) :

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **Compilez-la vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment vos Favoris, vos clés et vos recherches mémorisées, ainsi que ses paramètres. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous demande une fois de plus et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers que vous avez sauvegardés restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que vous
  avez choisi vous-même reste toujours intact. Le dossier de l'application ne disparaît que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenReaction.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenReaction`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenReaction.AppImage`, puis `~/aGolden/aGoldenReaction`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

## Notes

- Windows 10 / 11 (64 bits) et Linux (64 bits). Pas de version Android pour le moment.
- Les sources ont leurs propres conditions d'utilisation ; l'application ouvre leurs pages de recherche normales (ou leur API avec votre propre clé), de la même manière que vous le feriez. Un site qui modifie ses pages peut désactiver cette source jusqu'à ce que l'application soit mise à jour.
- Les clés que vous ajoutez (Claude, Klipy, GIPHY) restent sur votre appareil et ne sont envoyées qu'à leur propre service.
- Projet personnel, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrez un problème](../../issues/new/choose) (évitez d'y inclure des informations personnelles). Un problème de sécurité ? Consultez [SECURITY.md](.github/SECURITY.md).

## Ce qui a changé

Consultez [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## About

Trouvez rapidement des GIFs et des images de réaction, conservez vos favoris et collez-les dans Discord. Windows et Linux. Pas de compte, pas de suivi.
