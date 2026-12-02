# Medien: Was machst du?

Atividade em alemão para Klasse 2, Montessorischule Stadt Kleve, Herr Arruda.

Três histórias com três quadros ilustrados por história, reprodução e pausa. Escolhas múltiplas sem nota automática, área de desenho com 40 cores, três espessuras, borracha, desfazer e confirmação para limpar. Funciona com Pointer Events para mouse, dedo e caneta. Respostas e traços são guardados no IndexedDB e com cópia de recuperação local; há salvamento após alterações, salvamento ao avançar e intervalo de 20 segundos. Retome pelo botão Weitermachen no mesmo navegador.

## Publicação

Arquivos estáticos na pasta `medien/` do GitHub Pages de `eucidioarruda/lernwelten`. As ilustrações originais em `assets/geschichten.jpg` foram geradas para esta atividade. O movimento é uma sequência de três quadros com transição; não é vídeo ou animação contínua de personagens.

## Resultados privados

`config.js` contém o endereço público de recebimento do Apps Script e o link da planilha privada do professor. Esses endereços não concedem leitura da planilha. O recebimento não oferece consulta pública de trabalhos. O código Google (`Code.gs`) grava apenas na planilha identificada, insere os desenhos como imagens e atualiza cada registro pela identificação aleatória da sessão e revisão. Envios repetidos são idempotentes e versões antigas são ignoradas. Um bloqueio serializa atualizações simultâneas. O painel local não tem autenticação: só mostra trabalhos existentes no navegador atual. A planilha exige a conta Google autorizada.

Antes de usar a coleta central, publicar `Code.gs` no Apps Script, executar como o proprietário, habilitar recebimento de qualquer pessoa e colocar a URL `/exec` em `config.js`. A permissão Google necessária é Google Sheets; o código não pede acesso a e-mail, contatos ou Drive. O Google usa o escopo de edição de planilhas, embora este código opere somente na planilha indicada.

O formulário oculto envia os dados ao Apps Script. A página só confirma o recebimento após a resposta assinada pela identificação aleatória da solicitação, de uma origem Google permitida, com resultado positivo. Não são usados `no-cors` ou respostas opacas como prova de sucesso. Falhas de conexão mantêm a cópia local e permitem tentar novamente. O recebimento público aceita escrita validada, sem contas de alunos; não deve ser interpretado como autenticação de identidade. O endereço não deve ser usado para coleta pública irrestrita. Para trabalhos reais, usar a conta e o armazenamento acordados pela escola.

`lehrkraft.html` oferece a planilha privada, exportação CSV das escolhas e backup local com os desenhos. Cada trabalho pode ser exportado como HTML com imagens, pronto para abrir ou imprimir. Dados locais podem ser removidos pelo navegador, modo privado ou falta de espaço. Cópias locais não sincronizam para outros dispositivos por conta própria.

Na primeira história a pergunta ao personagem fictício não recolhe o nome real do aluno. O nome inicial serve apenas à identificação de sua produção; pode ser substituído por um código combinado. O consentimento para fotos deve ser discutido: aceitar a foto depois não substitui perguntar antes, e publicar ou compartilhar é uma decisão adicional.

## Ablauf auf dem iPad

Jede Geschichte startet automatisch. Nach Geschichte und Mehrfachauswahl öffnet „Jetzt malen“ eine eigene große Zeichenansicht. Die Papierform wird beim ersten Öffnen an den verfügbaren Platz angepasst und mit dem Bild gespeichert. Beim Drehen bleibt das Seitenverhältnis der Zeichnung erhalten. Stift und Radierer haben jeweils drei bildlich dargestellte Größen. Zurück zur Geschichte und erneutes Öffnen erhalten Antworten und Zeichnung.

Ao avançar (Jetzt malen, Weiter e Fertig), a atividade salva automaticamente; o botão Speichern foi removido. Ao terminar, aparecem somente a mensagem de incentivo e Noch einmal antworten, que abre uma nova tentativa com o mesmo primeiro nome e preserva a tentativa anterior.

Conexão de recebimento configurada e verificada em 02/12/2026 com duas respostas e um desenho de demonstração. Trabalhos anteriores permanecem no navegador em que foram criados; na área da Lehrkraft, o botão Gespeicherte Arbeiten an Tabelle senden envia as cópias locais para a planilha privada. A página final exibe apenas a mensagem solicitada em alemão e o botão Noch einmal antworten.

Ferramentas de desenho: balde com ícone para preencher áreas fechadas, borracha por trecho com três tamanhos e borracha de elemento para remover um traço contínuo ou um preenchimento inteiro. Desfazer restaura também os elementos removidos. Os preenchimentos são armazenados como faixas de pixels na resolução lógica da folha, mantendo a aparência ao reabrir, exportar e enviar. Os rótulos Bild 1/Bild 2/Bild 3 foram retirados da interface.
