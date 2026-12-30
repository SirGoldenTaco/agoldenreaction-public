<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Rechercher le bon GIF ou la bonne image de réaction rapidement, garder vos favoris et les coller dans Discord. Pour Windows et Linux.

Gratuit et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérifier vous-même](#checking-it-yourself)).

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou se lire un peu rigides. Les corrections sont les bienvenues (ouvrez un issue).

Ces noms correspondent aux onglets, écrans et boutons de l'application ; lorsque le texte en utilise un, utilisez exactement le mot de l'application :
Settings → Paramètres

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Rechercher"></a><br><b>Rechercher</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface de l'application elle-même, créée à partir de ce code (le petit libellé *Web* à côté de son nom est le mode d'aperçu dans lequel elles ont été prises). Il n'y a pas de capture d'écran des résultats de recherche, volontairement : elles montreraient les photos d'autres personnes.</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt les paramètres : un chemin d'étapes auquel vous pouvez naviguer, les paramètres de chaque étape sous forme de grandes cartes, avec ce que vous avez modifié et **Undo** à côté, et Back et Next toujours visibles. Rien ne change à moins que vous ne le changiez ; **Skip the start setup** laisse tout tel quel, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. **Bring settings from another aGolden app** (désactivé au départ, affiché uniquement lorsque une autre application aGolden sur cet ordinateur a enregistré son apparence) copie le thème, la langue, la barre aGoldenHub et les interrupteurs Window de cette application ; rien ne quitte l'ordinateur. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent d'abord.

Pour rechercher, activez au moins une source (**Paramètres → Sources**) et **Internet** (**Paramètres → AI/Internet**) : les deux sont désactivés au départ.

## Ce qu'elle fait

- **Recherchez avec vos propres mots** (« pikachu surpris », « moi quand le build passe enfin »), pour des GIF, des images ou les deux.
- **Les sources de votre choix :** **Tenor**, **le web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) et **Klipy** ou **GIPHY** avec votre propre clé gratuite. **Aucune n'est activée au départ** : sélectionnez-les dans *Paramètres → Sources*.
- **Mon dossier (facultatif, désactivé) :** un dossier contenant vos propres images et GIF de réaction (Paramètres → Sources, trois niveaux de profondeur). Ceux dont le nom de fichier correspond à vos mots s'affichent sous *Depuis mon dossier*. Rien n'est modifié ni envoyé nulle part.
- **Recherche sécurisée :** les résultats pour adultes restent exclus à moins d'activer *Afficher les résultats pour adultes* (désactivé).
- **Internet (Paramètres → AI/Internet, désactivé au départ) :** tant qu'il est désactivé, rien dans l'application ne passe en ligne, sauf les vérifications de mises à jour (elles ont leurs propres interrupteurs), donc une recherche nécessite qu'il soit activé. Le désactiver d'abord montre ce qui s'arrête.
- **✦ Recherche IA (facultatif, IA démarre sur Désactivé) :** dans **Paramètres → AI/Internet → Qui répond ✨**, choisissez **Claude** (votre propre clé), **OpenRouter** (votre propre clé), **Autre service** (une adresse et une clé compatibles OpenAI que vous saisissez) ou **Sur cet ordinateur (Ollama)** (rien ne quitte votre ordinateur), puis activez **✦ Recherche IA**. L'IA transforme ce que vous décrivez en recherches et noms de mèmes appropriés, puis examine les candidats et place les vraies correspondances en premier, avec quelques mots expliquant pourquoi. Avec un service payant, vous payez ce service, par recherche. Plusieurs peuvent être cochés : dans ce cas, chaque recherche demande lequel répond. Ses réponses sont conservées une semaine sur cet appareil, donc la même recherche à nouveau ne coûte rien (*Oublier les réponses conservées de l'IA* les efface). Tant que l'IA est sur Désactivé, aucun bouton ✦ n'apparaît et rien n'est jamais envoyé à une IA.
- **En ouvrant un résultat**, il s'affiche à côté des résultats avec ses boutons : ← → vont à celui d'avant ou d'après, Enter le copie pour Discord, et vous pouvez glisser l'image directement dans Discord. **Plus comme ça** recherche à partir de son nom. **Humeurs rapides** (Paramètres → Rechercher, désactivé) ajoute des recherches en un clic sous la boîte de recherche (Oui, Non, Rire, Choqué…).
- **Ensuite :** **Copier pour Discord** met le fichier lui-même dans le presse-papiers (Ctrl+V dans Discord le téléverse, toujours animé ; sur Linux, cela nécessite `wl-clipboard` ou `xclip`, sinon son lien est copié et l'application l'indique). **Enregistrez-le**, gardez-le dans **Favoris** (✕ en supprime un) ou **Copier le lien**.
- **Limite de téléversement de Discord** (Paramètres → Discord : 10, 50 ou 500 Mo, 10 au départ) : un GIF ouvert indique s'il convient, **Convient à Discord** exclut ceux connus pour être trop lourds, et **Réduire pour Discord** (désactivé) copie la version allégée proposée par le site (Tenor, Klipy et GIPHY en ont une), ou le lien s'il n'y en a pas. L'application ne réencode pas les GIF.
- **Favoris comme étagères :** une par collection que vous créez, avec des étiquettes et une recherche dans les noms, étiquettes et collections. **Compter les favoris que j'utilise** (Paramètres → Favoris, désactivé) ajoute les étagères Les plus utilisés et Récemment utilisés ; il compte uniquement sur cet appareil (*Oublier les compteurs* les efface).
- **Mémoriser mes recherches (facultatif, désactivé) :** vos dernières recherches sous la boîte de recherche, uniquement sur cet appareil (✕ en oublie une, Tout effacer les oublie toutes). Désactivé : rien n'est conservé après une recherche. Le désactiver demande si l'on doit oublier celles qui sont conservées.
- **Lire les GIFs dans les résultats (facultatif, désactivé) :** désactivé, les résultats restent des images jusqu'à ce que vous pointiez vers l'un d'eux (moins de données). Un GIF ou une image qui ne peut pas être chargé affiche *Impossible de charger*.
- **Mises à jour :** *Vérifier les mises à jour* (le bouton en haut) ouvre un écran avec chaque étape ; ce qui se passe actuellement reste en haut. *Vérifier les mises à jour au démarrage de l'application*, *Installer immédiatement quand j'appuie sur Vérifier les mises à jour* et *Fermer l'écran de mise à jour tout seul* (Paramètres → Mises à jour) sont facultatifs (désactivés). Un téléchargement de mise à jour interrompu, qui n'est pas un programme, ou qui ne tient pas sur un disque plein est refusé et indique pourquoi.
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée avec un mot de passe) va vers les endroits que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée quand elle est branchée) ou **WebDAV / Nextcloud** (uniquement quand Internet est activé), à chaque modification, une fois par jour ou uniquement quand vous appuyez. **Verrouiller avec un mot de passe** chiffre la copie (AES-256-GCM, clé issue de votre mot de passe avec scrypt) ; **Comparer** montre ce qu'une copie modifierait et **Restaurer** la rétablit. Les copies sont conservées dans `C:\Users\<vous>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) et les endroits que vous avez choisis.
- **Journaux :** l'application conserve une courte liste de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide). Rien n'est envoyé. **Exporter mes journaux** (Paramètres → Journaux) enregistre une copie avec les détails personnels retirés d'abord (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriiez.
- **Votre apparence :** la même apparence que les autres applications aGolden : les onglets en une rangée de boutons joints dans la rangée du haut, Paramètres à droite. Dans une fenêtre large, Paramètres est un tableau : chaque groupe une carte en 2 ou 3 colonnes, une recherche en haut (elle trouve aussi des correspondances proches), Mises à jour et la Zone de danger en bas. **Où se trouve l'application** montre le .exe (AppImage) avec **Afficher** et **Déplacer…** (Démarrer avec Windows et les raccourcis le suivent). Thèmes Clair, Sombre et AMOLED, taille du texte, animations (désactivées au départ), options de la barre d'état système et *Démarrer avec Windows* (Linux : *Démarrer quand je me connecte*), tous désactivés. Sur Linux, l'icône de la barre d'état système nécessite le support AppIndicator (sur GNOME, une extension).
- **Grand texte et fenêtres étroites :** la taille du texte est le zoom réel de la fenêtre ; la rangée du haut reste une seule rangée (les éléments propres à l'application raccourcissent d'abord, puis Vérifier les mises à jour et Paramètres deviennent des icônes), et les fenêtres contextuelles, messages et Paramètres restent à l'intérieur de la fenêtre.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet.

**Tout est désactivé au départ.** Chaque source et chaque interrupteur dans Paramètres est désactivé la première fois que vous ouvrez l'application, **Internet** est désactivé et **Qui répond ✨** est réglé sur **Désactivé**, et l'application ne passe pas en ligne tant que vous n'avez pas activé Internet et lancé une recherche, ou appuyé sur *Vérifier les mises à jour*. Le thème suit le réglage clair / sombre de votre appareil tant que vous n'en avez pas choisi un.

## Télécharger et lancer

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenReaction.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Lancez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (ce qui coûte de l'argent chaque année), il est donc possible que Windows affiche *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est réellement généré à partir de ce code, consultez [Vérification par vos soins](#checking-it-yourself).

### Linux (64-bit)
> **Le fichier Linux est retiré pour l'instant.** Celui de la version 1.11 a été retiré le 22 décembre 2026, car un antivirus sur environ 70 l'a signalé. Cela ressemble à une fausse alerte, mais il reste retiré jusqu'à ce que la cause soit trouvée et corrigée. Les étapes ci-dessous fonctionneront de nouveau à son retour. [Détails](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Téléchargez **`aGoldenReaction.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier en tant que programme*, ou `chmod +x aGoldenReaction.AppImage`.
3. Ouvrez-le. Rien à installer, aucun droit d'administrateur requis. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

Pas encore de version Android. Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) dès qu'il y sera listé.

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les données](#where-it-keeps-things)), jamais à côté.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenReaction` :
  `Settings` (ses paramètres, Favoris, les réponses conservées par l'IA, vos clés si vous en ajoutez, chiffrées, et `logs` avec ses propres erreurs ; vos recherches uniquement si vous activez cette option), `Files` (ce que vous enregistrez, sauf si vous choisissez un autre dossier), `Backups` (uniquement si vous activez la Sauvegarde) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seul votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenReaction`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul). Une clé Claude d'une version antérieure n'est pas reprise : ajoutez-la à nouveau dans Paramètres → AI/Internet.
- **Les clés et mots de passe (vos clés IA, vos clés Klipy et GIPHY, et les mots de passe WebDAV et Sauvegarde) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau : uniquement pendant que l'app s'exécute, donc vous devez le saisir à nouveau la prochaine fois).
  Une clé conservée en texte brut par une version antérieure est chiffrée la première fois qu'elle est lue.
- **L'IA démarre sur Désactivé et Internet est désactivé.** Jusqu'à ce que vous choisissiez une IA dans Paramètres → AI/Internet, aucun bouton ✦ n'apparaît nulle part dans l'app et rien n'est jamais envoyé à une IA.

**Paramètres → Modifier…** choisit un autre dossier ; **Utiliser le dossier par défaut** revient en arrière. Lorsque vous le modifiez, l'app demande s'il faut déplacer ce qui est déjà enregistré : rien ne se déplace depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **Dossier de cette app** → **Ouvrir** affiche le dossier où elle conserve tout, et **Emplacement de l'app** → **Afficher** affiche le .exe (AppImage) lui-même. **Déplacer…** place le .exe (AppImage) dans un dossier que vous choisissez, après demande : Démarrer avec Windows et vos raccourcis vers celui-ci le suivent, l'app redémarre depuis là et l'ancienne copie est supprimée. Rien d'autre ne se déplace.

## Ce qu'elle touche sur votre PC

### Windows
| | |
|---|---|
| **Reads** | Ses propres paramètres. **My folder**, uniquement si vous en choisissez un : les noms et tailles des images et GIFs qu'il contient (trois niveaux de profondeur), ainsi que ceux dont les noms correspondent à vos mots, pour les afficher. Rien n'est modifié à l'intérieur. Le **start setup** recherche l'apparence enregistrée (`Settings\look.json` : thème, langue, barre aGoldenHub, bascules de fenêtre) des autres applications aGolden dans `C:\Users\<you>\aGolden`, afin de proposer **Bring settings from another aGolden app** ; rien d'autre de leur part n'est lu. |
| **Notes from aGoldenHub** | Pendant son fonctionnement, l'application recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez sa **Force close** (la copie ouverte se ferme alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application dans aGoldenHub alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'en lit rien ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (paramètres, Favoris, vos clés si vous en ajoutez, les réponses conservées de l'IA, son journal d'erreurs dans `logs`, et `look.json` avec son thème, sa langue, sa barre aGoldenHub et ses bascules de fenêtre pour le start setup d'une autre application aGolden ; vos recherches uniquement si vous activez cette option) et ce que vous enregistrez dans `C:\Users\<you>\aGolden\aGoldenReaction\Files` (ou le dossier de votre choix). Sauvegarde, uniquement si vous l'activez : ses copies dans `Backups` et dans les emplacements que vous avez choisis. Pour **Copier pour Discord** et le glisser-déposer d'un fichier : une copie de ce fichier dans votre dossier temporaire (`%TEMP%\aGoldenReaction`), supprimée après deux jours. Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.exe` à côté de l'ancien, remplacé sur place. |
| **Changes to Windows** | Uniquement si vous activez *Start with Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications de démarrage), supprimée lorsque vous la désactivez. Uniquement si vous appuyez sur **Move…** (Emplacement de l'application) : vos raccourcis vers le .exe (Bureau, menu Démarrer, barre des tâches) sont redirigés vers le nouvel emplacement. |
| **Administrator rights** | Jamais demandées. |

### Linux
| | |
|---|---|
| **Reads** | Ses propres paramètres. **Mon dossier**, uniquement si vous en choisissez un (comme sur Windows). La **configuration de démarrage** recherche l'apparence enregistrée (`Settings/look.json`) des autres applications aGolden dans `~/aGolden`, pour proposer **Importer les paramètres d'une autre application aGolden** ; rien d'autre de leur part n'est lu. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (paramètres, Favoris, vos touches si vous en ajoutez, les réponses conservées de l'IA, son journal d'erreurs dans `logs`, et `look.json` ; vos recherches uniquement si vous activez cette option) et ce que vous enregistrez dans `~/aGolden/aGoldenReaction/Files` (ou le dossier que vous choisissez). Sauvegarde, uniquement si vous l'activez : ses copies dans `Backups` et dans les emplacements que vous avez choisis. Pour **Copier pour Discord** et le glisser-déposer d'un fichier : une copie de ce fichier dans le dossier temporaire (`/tmp/aGoldenReaction` sur la plupart des systèmes), supprimée après deux jours. Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et renommé par-dessus. |
| **Changes to your system** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous désactivez l'option (**Déplacer…** le redirige vers le nouvel emplacement). |
| **Administrator rights** | Jamais demandées. |

## Ce qu'il envoie sur Internet

**Tout seul :** rien. Rien n'est chargé depuis Internet au démarrage (le correcteur orthographique est désactivé). Il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour*, ou à chaque ouverture si vous activez *Vérifier les mises à jour au démarrage de l'application*. Il ne s'installe jamais tout seul : vous appuyez sur Mettre à jour, sauf si vous activez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'elle trouve).

**Internet** (Paramètres → AI/Internet) est désactivé par défaut : tant qu'il est désactivé, rien de ce qui suit ne passe par Internet (seules les vérifications de mises à jour, qui ont leurs propres interrupteurs, et une IA **On this PC (Ollama)**, qui ne quitte jamais votre ordinateur). Tout le reste ne se produit que lorsque Internet est activé et que vous utilisez la fonctionnalité :

- **Une recherche** (uniquement lorsque vous en lancez une) : **vos mots** sont envoyés aux sources que vous avez activées : `tenor.com` (sa page de recherche), `www.bing.com` (Images Bing), `www.reddit.com`, `api.klipy.com` (avec votre clé Klipy), `api.giphy.com` (avec votre clé GIPHY). Les GIFs et images qu'ils renvoient sont chargés depuis leur emplacement d'origine. Ces sites voient votre adresse IP, comme pour toute recherche. Les requêtes vers Reddit indiquent qu'elles proviennent de aGoldenReaction ; les autres utilisent un nom de navigateur standard.
- **✦ Recherche IA** (uniquement si vous choisissez une IA dans Paramètres → AI/Internet, qui est désactivée par défaut, et que vous activez ✦ Recherche IA) : vos mots, ainsi que de petites images fixes de jusqu'à 40 candidats, sont envoyés à l'IA que vous avez choisie, avec votre clé. **Claude :** `api.anthropic.com` ; **OpenRouter :** `openrouter.ai` ; **Autre service :** l'adresse que vous avez saisie ; **On this PC (Ollama) :** `127.0.0.1:11434`, qui ne quitte jamais votre ordinateur. Si plusieurs sont cochées, chaque recherche demande laquelle répond.
- **Copier pour Discord / Enregistrer / glisser-déposer :** télécharge ce GIF ou cette image spécifique depuis son emplacement d'origine (un élément ouvert est récupéré un instant après son ouverture, afin qu'il puisse être glissé-déposé). Avec **Réduire pour Discord** activé, un fichier dépassant la limite est remplacé par la copie plus légère du même site.
- **WebDAV / Nextcloud**, uniquement si vous avez activé la Sauvegarde avec un emplacement WebDAV et que Internet est activé : la copie de sauvegarde, vers l'adresse que vous avez saisie, avec le nom d'utilisateur et le mot de passe que vous avez fournis.
- **Vérifications de mises à jour :** `github.com` : l'adresse de la « dernière version » de ce dépôt (c'est-à-dire la version la plus récente), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte ni l'un ni l'autre dans sa limite horaire ; s'il indique un jour « trop de requêtes », l'application vous indique l'heure à laquelle réessayer.
- **Ouvrir la page :** l'ouvre dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui permet de naviguer entre elles. Les deux sont
  de simples liens : rien n'est chargé ni envoyé tant que vous ne cliquez pas sur l'un d'eux.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyse et pas de serveur de journalisation : le journal d'erreurs reste sur votre ordinateur. Une clé IA, si vous en ajoutez une, reste sur votre appareil et n'est envoyée qu'au service auquel elle appartient (avec une clé payante, chaque recherche coûte un peu sur votre propre compte là-bas).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commandes de Windows attend la fermeture de l'application, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois l'application fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

Désactiver **Internet**, ou régler l'IA sur **Désactivé**, affiche d'abord une fenêtre contextuelle listant tout ce qui s'arrête dans cette application. **Déplacer…** (Emplacement de l'application) demande d'abord, en indiquant d'où vers où.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : la cocher et appuyer sur **Quitter** désactive **Demander avant de quitter**, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a de telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demande à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque version indique le commit et fournit un lien vers la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal :** chaque version liste le SHA-256 de chaque fichier et lie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a aucune adresse vers laquelle envoyer des journaux ou des rapports.
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** ne peuvent pas être annulés : ils suppriment vos Favoris, vos clés et vos recherches mémorisées, ainsi que ses paramètres et son journal d'erreurs. **Les fichiers que vous avez enregistrés restent** sauf si vous cochez la case ci-dessous, et il en va de même pour les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous souhaitez les éliminer.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et affiche exactement ce qui sera supprimé et ce qui restera ; rien ne se passe si vous ne répondez pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et son démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les fichiers que vous avez enregistrés restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non cochée par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement si rien n'y reste.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenReaction.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenReaction`
(son dossier `Files` contient ce que vous avez enregistré : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenReaction.AppImage`, puis `~/aGolden/aGoldenReaction`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau de clés système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de clés de votre bureau.

## Remarques

- Windows 10 / 11 (64 bits) et Linux (64 bits). Pas encore de version Android.
- Les sources ont leurs propres conditions d'utilisation ; l'application ouvre leurs pages de recherche normales (ou leur API avec votre propre clé), de la même manière que vous le feriez. Un site qui modifie ses pages peut désactiver cette source jusqu'à ce que l'application soit mise à jour.
- Les clés que vous ajoutez (vos clés IA, Klipy, GIPHY) restent sur votre appareil et ne sont envoyées qu'à leur propre service.
- Un projet de loisir, fourni en l'état, sans garantie.
- Vous avez trouvé un bug ? [Ouvrir un problème](../../issues/new/choose) (ne pas y inclure de détails personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version énumère également les fichiers modifiés par rapport à la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## À propos

Recherchez rapidement des GIFs et images de réaction, conservez vos favoris et collez-les dans Discord. Windows et Linux. Aucun compte, aucun suivi.
