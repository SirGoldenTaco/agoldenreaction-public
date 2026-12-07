<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenReaction

Encontre o GIF ou imagem de reação perfeita rapidamente, salve seus favoritos e cole no Discord. Para Windows e Linux.

Gratuito e de código aberto. Os downloads são construídos a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando você mesmo](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Configurações (tudo desativado)"></a><br><b>Configurações (tudo desativado)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo, geradas a partir deste código (o pequeno rótulo *Web* ao lado do nome indica o modo de visualização em que foram tiradas). Não há captura de tela dos resultados da pesquisa propositalmente: eles mostrariam fotos de outras pessoas.</sub>

## Primeiro início

Na primeira vez que você abrir o (aGolden app) (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **Pesquise com suas próprias palavras** ("surprised pikachu", "me when the build finally passes"), por GIFs, imagens ou ambos.
- **Fontes que você escolhe:** **Tenor**, **a web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) e **Klipy** ou **GIPHY** com sua própria chave gratuita. **Nenhuma está ativada inicialmente**: escolha-as em *Settings → Sources* (L1).
- **Pesquisa segura:** resultados para adultos ficam de fora, a menos que você ative *Show adult results* (desativado).
- **Claude (opcional, desativado):** com sua própria chave de API Claude, Claude transforma o que você descreve nas pesquisas e nomes de memes corretos, então analisa os candidatos e coloca as correspondências reais em primeiro lugar. Você paga à Anthropic por isso, por pesquisa. Suas respostas são mantidas por uma semana neste dispositivo, então a mesma pesquisa novamente não custa nada (*Forget Claude's kept answers* limpa-as).
- **A IA permanece fora da vista até que você queira.** Settings → **Show AI features** começa desativado: até que você o ative, nada sobre IA aparece em lugar nenhum no aplicativo, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Então:** **Copy for Discord** coloca o arquivo em si na área de transferência (Ctrl+V no Discord o carrega, ainda animado; no Linux isso precisa de `wl-clipboard` ou `xclip`, caso contrário, seu link é copiado e o aplicativo diz isso). **Save** (Salvar) para salvá-lo, mantenha-o em **Favorites** (✕ remove um), ou **Copy link** (Copiar link).
- **Lembre-se das minhas pesquisas (opcional, desativado):** suas últimas pesquisas abaixo da caixa de pesquisa, apenas neste dispositivo (✕ esquece uma, Clear all esquece todas). Desativado: nada é mantido após uma pesquisa. Desativá-lo pergunta se você deseja esquecer os que foram mantidos.
- **Reproduza GIFs nos resultados (opcional, desativado):** desativado, os resultados são imagens estáticas até que você aponte para um (menos dados). Um GIF ou imagem que não pode ser carregado diz *Couldn't load* (Não foi possível carregar).
- **Updates:** *Check for updates* (o botão no topo). *Check for updates when the app opens* (Verificar atualizações quando o aplicativo abrir) e *Install right away when I press Check for updates* (Instalar imediatamente quando eu pressionar Verificar atualizações) (Settings → Updates) são opcionais (desativados).
- **Sua aparência:** Temas Light, Dark e AMOLED, tamanho do texto, opções da bandeja e *Start with Windows* (Linux: *Start when I sign in*), todos desativados. No Linux, o ícone da bandeja precisa de suporte AppIndicator (no GNOME, uma extensão).

**Tudo começa desativado.** Cada fonte e cada interruptor em Settings está desativado na primeira vez que você o abre, e o aplicativo não entra online até que você inicie uma pesquisa ou pressione *Check for updates* (L2). O tema segue a configuração clara/escura do seu dispositivo até que você escolha um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenReaction.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Execute-o. Nada para instalar.
3. O arquivo não é assinado digitalmente (isso custa dinheiro todo ano), então o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar de qualquer forma**. Para ter certeza de que o arquivo realmente foi construído a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenReaction.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar o arquivo como programa*, ou `chmod +x aGoldenReaction.AppImage`.
3. Abra-o. Nada para instalar, sem direitos de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais recente: `sudo apt install libfuse2t64`).

Ainda não há versão para Android. Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) quando ele listar o aplicativo.

O arquivo .exe e o AppImage são executados de qualquer pasta que você os coloque e podem ser movidos a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dele.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (suas configurações, Favoritos, respostas salvas do Claude, suas chaves se você as adicionar; suas buscas apenas se você ativar isso), `Files` (o que você salva, a menos que escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenReaction`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (suas chaves Claude, Klipy e GIPHY) são guardadas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  gerenciador de chaves do sistema (sem um gerenciador de chaves: apenas enquanto o app estiver rodando, então você a digitará novamente na próxima vez).
  Uma chave de uma versão anterior que estava em texto simples é criptografada na primeira vez que é lida.

**Configurações → Alterar…** escolhe outra pasta; **Usar o padrão** retorna. Quando você a altera, o app pergunta se deve mover o que já foi salvo: nada é movido de uma pasta que você escolheu (apenas de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que ele afeta no seu PC

### Windows
| | |
|---|---|
| **Reads** | Nada dos seus dados fora de suas próprias configurações. |
| **Notes from aGoldenHub** | Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Force close** (a cópia aberta então fecha normalmente), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (configurações, Favoritos, suas chaves se você as adicionar, respostas mantidas do Claude; suas buscas apenas se você ativar isso) e o que você salva em `C:\Users\<you>\aGolden\aGoldenReaction\Files` (ou a pasta que você escolher). Enquanto uma atualização que você escolheu instala: o novo `.exe` ao lado do antigo, trocado no lugar. |
| **Changes to Windows** | Apenas se você ativar *Start with Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativar. |
| **Administrator rights** | Nunca solicitado. |

### Linux
| | |
|---|---|
| **Reads** | Nada dos seus dados fora de suas próprias configurações. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (configurações, Favoritos, suas chaves se você as adicionar, respostas salvas do Claude; suas pesquisas apenas se você ativar) e o que você salva em `~/aGolden/aGoldenReaction/Files` (ou a pasta que você escolher). Durante uma atualização que você escolher: o novo `.AppImage` é baixado ao lado do que você está executando e o substitui. |
| **Changes to your system** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Administrator rights** | Nunca solicitado. |

## O que ele envia pela internet

**Por si só:** nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Ele só verifica se há atualizações quando você pressiona *Verificar atualizações*, ou toda vez que ele abre se você ativar *Verificar atualizações ao abrir o aplicativo*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que você ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (então uma verificação que você inicia instala o que encontra).

Tudo o mais acontece apenas quando você usa o recurso:

- **Uma pesquisa** (apenas quando você inicia uma): **suas palavras** vão para as fontes que você ativou: `tenor.com` (sua página de pesquisa), `www.bing.com` (Bing Imagens), `www.reddit.com`, `api.klipy.com` (com sua chave Klipy), `api.giphy.com` (com sua chave GIPHY). Os GIFs e imagens que eles respondem são carregados de onde estão. Esses sites veem seu endereço IP, como em qualquer pesquisa. As solicitações ao Reddit dizem que vêm de aGoldenReaction; os outros usam um nome de navegador normal.
- **Claude (opcional, desligado):** apenas se você o ativar e adicionar sua chave: suas palavras e pequenos quadros estáticos de até 40 candidatos vão para `api.anthropic.com`.
- **Copiar para Discord / Salvar:** baixa aquele GIF ou imagem de onde está.
- **Verificações de atualização:** `github.com`: onde o endereço do "último lançamento" deste repositório aponta (essa é a versão mais recente) e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite de hora em hora; se algum dia disser "muitos", o aplicativo informa a você o horário para tentar novamente.
- **Abrir a página:** abre-a em seu navegador, apenas quando você clica nela.

- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desligada por padrão) adiciona uma barra que passa por eles. Ambos são links simples: nada é carregado ou enviado até que você clique em um.

Esta é a lista completa de endereços no código. Não há conta, sem anúncios, sem análise e sem servidor de registro. Uma chave da API Claude, se você adicionar uma, permanece em seu dispositivo e vai apenas para `api.anthropic.com` (cada pesquisa custa um pouco em sua própria conta do Console Claude).

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização**, ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app fechar).

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up informa isso e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar essa caixa e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula ao build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem seus Favoritos, suas chaves e suas pesquisas memorizadas, com suas configurações. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e ao iniciar com o Windows (Linux: no login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Arquivos que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu permanece sempre. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenReaction.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenReaction`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenReaction.AppImage`, então `~/aGolden/aGoldenReaction`. Se você ativou *Iniciar quando eu fizer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu gerenciador de chaves do sistema permanece lá até que você a remova
com o app gerenciador de chaves da sua área de trabalho.

## Notes

- Windows 10 / 11 (64-bit) e Linux (64-bit). Sem versão Android ainda.
- As fontes têm seus próprios termos de uso; o app abre suas páginas de pesquisa normais (ou sua API com sua própria chave), da mesma forma que você faria. Um site que altera suas páginas pode interromper essa fonte até que o app seja atualizado.
- Chaves que você adiciona (Claude, Klipy, GIPHY) permanecem no seu dispositivo e vão apenas para o serviço deles.
- Um projeto pessoal, fornecido como está, sem garantia.
- Encontrou um bug? [Abrir uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dele). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licence

[MIT](LICENSE).

## About

Encontre GIFs e imagens de reação rapidamente, mantenha favoritos e cole-os no Discord. Windows e Linux. Sem conta, sem rastreamento.
