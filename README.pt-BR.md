<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Encontre o GIF ou a imagem de reação certa rapidamente, mantenha seus favoritos e cole no Discord. Para Windows e Linux.

Gratuito e de código aberto. Os downloads são gerados a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por conta própria](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Buscar"></a><br><b>Buscar</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Configurações (tudo desligado)"></a><br><b>Configurações (tudo desligado)</b></td></tr>
</table>

<sub>As capturas de tela são da própria interface do aplicativo, geradas a partir deste código (o pequeno rótulo *Web* ao lado do nome é o modo de pré-visualização em que foram capturadas). Não há, de propósito, nenhuma captura de tela dos resultados de busca: elas mostrariam fotos de outras pessoas.</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre as configurações: um caminho de etapas pelas quais você pode pular, com as configurações de cada etapa em cartões grandes, mostrando o que você alterou e **Desfazer** ao lado, com Voltar e Avançar sempre visíveis. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. **Trazer configurações de outro aplicativo aGolden** (desativado inicialmente, exibido apenas quando outro aplicativo aGolden neste computador salvou seu visual) copia o tema, o idioma, a barra aGoldenHub e as alternâncias de Janela daquele aplicativo; nada sai do computador. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

Para pesquisar, ative pelo menos uma fonte (**Configurações → Fontes**) e **Internet** (**Configurações → AI/Internet**): ambas começam desativadas.

## O que ele faz

- **Busque com suas próprias palavras** ("pikachu surpreso", "eu quando o build finalmente passa"), para GIFs, imagens ou ambos.
- **Fontes que você escolhe:** **Tenor**, **a web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) e **Klipy** ou **GIPHY** com sua própria chave gratuita. **Nenhuma está ativada no início**: escolha-as em *Configurações → Fontes*.
- **Minha pasta (opcional, desativada):** uma pasta com suas próprias imagens e GIFs de reação (Configurações → Fontes, três níveis de profundidade). As cujos nomes de arquivo correspondem às suas palavras aparecem sob *Da minha pasta*. Nada nela é alterado ou enviado para qualquer lugar.
- **Busca segura:** resultados adultos ficam de fora, a menos que você ative *Mostrar resultados adultos* (desativado).
- **Internet (Configurações → AI/Internet, desativada no início):** enquanto estiver desativada, nada no app vai para a internet, exceto verificações de atualização (que têm seus próprios interruptores), então uma busca precisa que ela esteja ativada. Desativá-la primeiro mostra o que para.
- **✦ Busca com IA (opcional, IA começa em Desativada):** em **Configurações → AI/Internet → Quem responde ✨**, escolha **Claude** (sua própria chave), **OpenRouter** (sua própria chave), **Outro serviço** (um endereço e chave compatíveis com OpenAI que você digita) ou **Neste PC (Ollama)** (nada sai do seu computador), depois ative **✦ Busca com IA**. A IA transforma o que você descreve nas buscas e nomes de memes corretos, depois examina os candidatos e coloca as correspondências reais primeiro, com algumas palavras sobre o porquê. Com um serviço pago, você paga aquele serviço, por busca. Vários podem ser marcados: então cada busca pergunta qual deles responde. Suas respostas são mantidas por uma semana neste dispositivo, então a mesma busca novamente não custa nada (*Esquecer as respostas mantidas da IA* as limpa). Enquanto a IA está em Desativada, nenhum botão ✦ aparece e nada é enviado para uma IA.
- **Abrindo um** mostra-o ao lado dos resultados com seus botões: ← → vai para o anterior ou próximo, Enter copia-o para o Discord, e você pode arrastar a imagem diretamente para o Discord. **Mais como este** busca a partir do seu nome. **Humores rápidos** (Configurações → Buscar, desativado) adiciona buscas de um toque abaixo da caixa de busca (Sim, Não, Rir, Choqueado…).
- **Depois:** **Copiar para o Discord** coloca o próprio arquivo na área de transferência (Ctrl+V no Discord faz o upload, ainda animado; no Linux isso precisa de `wl-clipboard` ou `xclip`, caso contrário seu link é copiado e o app diz isso). **Salvar** o, mantê-lo em **Favoritos** (✕ remove um) ou **Copiar link**.
- **Limite de upload do Discord** (Configurações → Discord: 10, 50 ou 500 MB, 10 no início): um GIF aberto diz se cabe, **Cabe no Discord** exclui os conhecidos por serem pesados demais, e **Reduzir para o Discord** (desativado) copia a cópia mais leve oferecida pelo site (Tenor, Klipy e GIPHY têm uma), ou o link quando não há. O app não recodifica GIFs.
- **Favoritos como prateleiras:** uma por coleção que você cria, com tags e uma busca entre nomes, tags e coleções. **Contar os favoritos que uso** (Configurações → Favoritos, desativado) adiciona as prateleiras Mais usados e Usados recentemente; ele conta apenas neste dispositivo (*Esquecer as contagens* as limpa).
- **Lembrar minhas buscas (opcional, desativado):** suas últimas buscas abaixo da caixa de busca, apenas neste dispositivo (✕ esquece uma, Limpar tudo esquece todas). Desativado: nada é mantido após uma busca. Desativá-lo pergunta se deseja esquecer as mantidas.
- **Reproduzir GIFs nos resultados (opcional, desativado):** desativado, os resultados são imagens estáticas até você apontar para um (menos dados). Um GIF ou imagem que não pode ser carregado diz *Não foi possível carregar*.
- **Atualizações:** *Verificar atualizações* (o botão no topo) abre uma tela com cada etapa; o que está acontecendo agora fica no topo. *Verificar atualizações ao abrir o app*, *Instalar imediatamente quando eu pressionar Verificar atualizações* e *Fechar a tela de atualização por conta própria* (Configurações → Atualizações) são opcionais (desativados). Um download de atualização que é interrompido, não é um programa, ou não cabe em um disco cheio é recusado e diz o porquê.
- **Backup (opcional, desativado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves apenas em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando conectada) ou **WebDAV / Nextcloud** (apenas enquanto a Internet está ativada), a cada alteração, uma vez por dia ou apenas quando você pressionar. **Bloquear com uma senha** criptografa a cópia (AES-256-GCM, chave da sua senha com scrypt); **Comparar** mostra o que uma cópia alteraria e **Restaurar** a recupera. As cópias são mantidas em `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) e nos lugares que você escolheu.
- **Logs:** o app mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia). Nada é enviado. **Exportar meus logs** (Configurações → Logs) salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, e-mail e endereços da internet, chaves) e mostra-a antes de você salvá-la.
- **Seu visual:** o mesmo visual dos outros apps aGolden: as abas como uma linha de botões unidos na linha do topo, Configurações à direita. Em uma janela larga, Configurações é um quadro: cada grupo um cartão em 2 ou 3 colunas, uma busca no topo (ela também encontra correspondências próximas), Atualizações e a Zona de Perigo atravessando a parte inferior. **Onde o app está** mostra o .exe (AppImage) com **Mostrar** e **Mover…** (Iniciar com Windows e os atalhos o seguem). Temas Claro, Escuro e AMOLED, tamanho do texto, movimento (desativado no início), opções da bandeja e *Iniciar com Windows* (Linux: *Iniciar quando eu fizer login*), todos desativados. No Linux, o ícone da bandeja precisa de suporte a AppIndicator (no GNOME, uma extensão).
- **Texto grande e janelas estreitas:** o tamanho do texto é o zoom real da janela; a linha do topo permanece uma linha (as coisas do próprio app encurtam primeiro, depois Verificar atualizações e Configurações se tornam ícones), e pop-ups, mensagens e Configurações permanecem dentro da janela.
- **Telas de toque:** deslize para a esquerda ou direita para mudar de aba.

**Tudo começa desligado.** Toda fonte e toda chave em Configurações está desligada na primeira vez que você abre o app, **Internet** começa desligado e **Quem responde ✨** começa em **Desligado**, e o app não vai online até você ligar Internet e iniciar uma busca, ou pressionar *Verificar atualizações*. O tema segue a configuração de claro / escuro do seu dispositivo até você escolher um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenReaction.exe`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Execute-o. Nada a instalar.
3. O arquivo não possui assinatura de código (isso custa dinheiro todo ano), então o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar mesmo assim**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
> **O arquivo para Linux está fora do ar por enquanto.** O da versão 1.11 foi retirado em 22 de dezembro de 2026 porque um de cerca de 70 antivírus o sinalizou. Parece um alarme falso, mas ele continua fora do ar até a causa ser encontrada e corrigida. Os passos abaixo voltam a funcionar quando ele retornar. [Detalhes](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Baixe **`aGoldenReaction.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenReaction.AppImage`.
3. Abra-o. Nada para instalar, sem privilégios de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais novo: `sudo apt install libfuse2t64`).

Ainda não há versão para Android. Ou instale-a do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) assim que ela for listada.

O .exe e o AppImage funcionam de qualquer pasta onde você os colocar, e você pode movê-los a qualquer momento: o que o app mantém fica
na própria pasta dele (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (suas configurações, Favoritos, as respostas guardadas pela IA, suas chaves se você adicioná-las, criptografadas, e `logs` com seus próprios erros; suas buscas apenas se você ativar isso), `Files` (o que você salva, a menos que escolha outra pasta), `Backups` (apenas se você ativar Backup) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua.
- **Linux:** o mesmo, em `~/aGolden/aGoldenReaction`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  a pasta antiga é removida apenas depois que a cópia é verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho). Uma chave Claude de uma versão anterior não é transferida: adicione-a novamente em Configurações → AI/Internet.
- **Chaves e senhas (suas chaves de IA, suas chaves Klipy e GIPHY, e as senhas WebDAV e Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.
- **A IA começa em Off e a Internet começa desligada.** Até que você escolha uma IA em Configurações → AI/Internet, nenhum botão ✦ aparece em lugar nenhum do app e nada é enviado para uma IA.

**Configurações → Change…** escolhe outra pasta; **Use the default** volta. Quando você altera, o app pergunta se deve mover o que já está salvo: nada se move de uma pasta que você escolheu (apenas da própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **This app's folder** → **Open** mostra a pasta onde ele guarda tudo, e **Where the app is** → **Show** mostra o próprio .exe (AppImage). **Move…** coloca o .exe (AppImage) em uma pasta que você escolhe, depois de perguntar: Iniciar com o Windows e seus atalhos para ele o seguem, o app reinicia de lá e a cópia antiga é excluída. Nada mais se move.

## No que ele mexe no seu PC

### Windows
| | |
|---|---|
| **Reads** | Suas próprias configurações. **My folder**, apenas se você escolher uma: os nomes e tamanhos das imagens e GIFs nela (três níveis de profundidade), e aqueles cujos nomes correspondem às suas palavras, para exibi-los. Nada nela é alterado. O **start setup** procura a aparência salva (`Settings\look.json`: tema, idioma, barra aGoldenHub, alternadores de Janela) de outros aplicativos aGolden em `C:\Users\<you>\aGolden`, para oferecer **Bring settings from another aGolden app**; nada mais deles é lido. |
| **Notes from aGoldenHub** | Enquanto o aplicativo está em execução, ele procura cerca de duas vezes por segundo por dois pequenos arquivos de nota na sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o aplicativo, ou por uma segunda cópia deste aplicativo quando você escolher seu **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no aplicativo lá enquanto ele já está aberto (ele vem para a frente). O aplicativo exclui a nota e não lê nada dela; ele também exclui uma nota remanescente quando inicia. Nada vai para a internet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (configurações, Favoritos, suas chaves se você adicioná-las, as respostas mantidas da IA, seu log de erros em `logs`, e `look.json` com seu tema, idioma, barra aGoldenHub e alternadores de Janela para o start setup de outro aplicativo aGolden; suas buscas apenas se você ativar isso) e o que você salva em `C:\Users\<you>\aGolden\aGoldenReaction\Files` (ou a pasta que você escolher). Backup, apenas se você ativar: suas cópias em `Backups` e nos locais que você escolheu. Para **Copiar para o Discord** e arrastar um para fora: uma cópia daquele arquivo específico na sua pasta temporária (`%TEMP%\aGoldenReaction`), removida após dois dias. Enquanto uma atualização que você escolheu instala: o novo `.exe` ao lado do antigo, trocado no lugar. |
| **Changes to Windows** | Apenas se você ativar *Start with Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativa. Apenas se você pressionar **Move…** (Onde o aplicativo está): seus atalhos para o .exe (Área de Trabalho, menu Iniciar, barra de tarefas) são apontados para o novo local. |
| **Administrator rights** | Nunca solicitadas. |

### Linux
| | |
|---|---|
| **Reads** | Suas próprias configurações. **My folder**, apenas se você escolher uma (como no Windows). O **start setup** procura o visual salvo (`Settings/look.json`) de outros aplicativos aGolden em `~/aGolden`, para oferecer **Bring settings from another aGolden app**; nada mais deles é lido. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (configurações, Favoritos, suas chaves se você adicioná-las, as respostas mantidas da IA, seu log de erros em `logs` e `look.json`; suas buscas apenas se você ativar isso) e o que você salvar em `~/aGolden/aGoldenReaction/Files` (ou a pasta que você escolher). Backup, apenas se você ativar: suas cópias em `Backups` e nos locais que você escolheu. Para **Copiar para o Discord** e arrastar um para fora: uma cópia daquele arquivo específico na pasta temporária (`/tmp/aGoldenReaction` na maioria dos sistemas), removida após dois dias. Enquanto uma atualização que você escolheu é instalada: o novo `.AppImage` é baixado ao lado do que você está executando e renomeado sobre ele. |
| **Changes to your system** | Apenas se você ativar *Start when I sign in*: um arquivo em `~/.config/autostart`, removido quando você desativa (**Move…** aponta para o novo local). |
| **Administrator rights** | Nunca solicitados. |

## O que ele envia pela internet

**Por si só:** nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Ele só verifica atualizações quando você pressiona *Verificar atualizações*, ou a cada abertura se você ativar *Verificar atualizações ao abrir o app*. Ele nunca instala por conta própria: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (nesse caso, uma verificação que você inicia instala o que encontrar).

**Internet** (Configurações → AI/Internet) começa desligada: enquanto estiver desligada, nada abaixo vai para a internet (apenas verificações de atualização, que têm seus próprios interruptores, e uma IA **On this PC (Ollama)**, que nunca sai do seu computador). Tudo o mais acontece apenas quando Internet está ligada e você usa o recurso:

- **Uma busca** (apenas quando você inicia uma): **suas palavras** vão para as fontes que você ativou: `tenor.com` (sua página de busca), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (com sua chave Klipy), `api.giphy.com` (com sua chave GIPHY). Os GIFs e imagens que eles respondem são carregados de onde estão. Esses sites veem seu endereço IP, como em qualquer busca. As requisições ao Reddit dizem que vêm de aGoldenReaction; os outros usam um nome de navegador normal.
- **✦ Busca IA** (apenas se você escolher uma IA em Configurações → AI/Internet, que começa em Off, e ativar ✦ Busca IA): suas palavras, e pequenos quadros estáticos de até 40 candidatos, vão para a IA que você escolheu, com sua chave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Outro serviço:** o endereço que você digitou; **On this PC (Ollama):** `127.0.0.1:11434`, que nunca sai do seu computador. Com várias marcadas, cada busca pergunta qual delas responde.
- **Copiar para o Discord / Salvar / arrastar um para fora:** baixa aquele GIF ou imagem de onde está (um aberto é buscado um momento depois de você abri-lo, para que possa ser arrastado). Com **Reduzir para o Discord** ligado, um arquivo acima do limite é a cópia mais leve do mesmo site.
- **WebDAV / Nextcloud**, apenas se você ativou Backup com um local WebDAV e Internet está ligada: a cópia de backup, para o endereço que você digitou, com o nome de usuário e a senha que você forneceu.
- **Verificações de atualização:** `github.com`: para onde o endereço de "última liberação" deste repositório aponta (essa é a versão mais recente), e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite horário; se ele disser "muitas requisições", o app informa a hora para tentar novamente.
- **Abrir a página:** abre-a no seu navegador, apenas quando você clica nela.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão exibe um dos outros aplicativos públicos da aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativada inicialmente) adiciona uma barra que percorre esses aplicativos. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um deles.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análise de dados nem servidor de logs: o log de erros permanece no seu computador. Uma chave de IA, se você adicionar uma, permanece no seu dispositivo e é enviada apenas para o serviço ao qual pertence (com uma chave paga, cada pesquisa custa um pouco na sua própria conta lá).

## Pop-ups e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com seu próprio visual. Uma janela de comando só aparece em dois casos, e um pop-up do próprio aplicativo avisa antes, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows espera o aplicativo fechar, coloca a nova versão no lugar do antigo .exe, abre o aplicativo novamente e fecha a si mesmo) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui o trabalho depois que o aplicativo tiver fechado).

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a fechá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar aquela cópia; nada mais é executado. **Não** deixa tudo como está.

Desativar a **Internet** ou definir a IA como **Desativada** primeiro exibe uma janela pop-up com tudo o que é interrompido neste aplicativo. **Mover…** (Onde o aplicativo está) pergunta primeiro, mostrando de onde para onde.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e Configurações a reativa. Nenhum outro pop-up tem essa caixa; a Zona de perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal:** cada release lista o SHA-256 de cada arquivo e vincula seu scan no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o app não possui nenhum endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo-o

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles apagam seus Favoritos, suas chaves e suas buscas lembradas, junto com suas configurações e seu log de erros. **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**Do aplicativo:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abrir). Pressione um botão 3 vezes, então o aplicativo
pergunta uma última vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e abre-a novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e o início com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando está dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **Os arquivos que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo é removida apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenReaction.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenReaction`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenReaction.AppImage`, depois `~/aGolden/aGoldenReaction`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu keyring do sistema permanece lá até que você a remova
com o aplicativo de keyring da sua área de trabalho.

## Observações

- Windows 10 / 11 (64 bits) e Linux (64 bits). Ainda não há versão para Android.
- As fontes possuem seus próprios termos de uso; o app abre as páginas de busca normais delas (ou sua API com a sua própria chave), da mesma forma que você faria. Um site que altere suas páginas pode interromper essa fonte até que o app seja atualizado.
- As chaves que você adicionar (suas chaves de IA, Klipy, GIPHY) permanecem no seu dispositivo e são enviadas apenas para o serviço correspondente.
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (não inclua dados pessoais nela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Encontre GIFs e imagens de reação rapidamente, mantenha favoritos e cole-os no Discord. Windows e Linux. Sem conta, sem rastreamento.
