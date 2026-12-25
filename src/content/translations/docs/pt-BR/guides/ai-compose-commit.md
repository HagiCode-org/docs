---
title: Guia do Super Commit
description: Saiba quando usar o Super Commit, como acioná-lo, como funciona a confirmação e quais são as limitações, para deixar as mensagens de commit do Git mais consistentes e de melhor qualidade.
---

## Visão geral

### O que é o Super Commit

O Super Commit lê as alterações de código atuais e gera mensagens de commit no padrão Conventional Commits. O objetivo é direto: gastar menos tempo escrevendo commits e deixar o histórico mais claro.

Estes cenários são os mais indicados para ele:
- Grandes volumes de alterações que precisam ser commitados rapidamente
- Quando você quer manter as mensagens de commit em um formato padronizado
- Quando precisa montar um commit combinado com vários arquivos relacionados
- Quando usa um projeto com múltiplos repositórios gerenciado pelo monospecs

### Comparação com o commit manual tradicional

| Característica | Commit manual tradicional | Super Commit |
|------|-------------|-------------------|
| **Qualidade do commit** | Depende da experiência e dos hábitos de cada pessoa, com qualidade irregular | Gerado automaticamente com base em boas práticas, com qualidade estável |
| **Velocidade do commit** | Exige pensar com cuidado e organizar bem o texto | Um clique para acionar, com análise e geração feitas pela IA |
| **Consistência** | Tende a apresentar estilos inconsistentes | Segue um formato unificado e mantém o estilo consistente |
| **Tratamento de múltiplos repositórios** | Exige fazer o commit em cada repositório separadamente | Identifica automaticamente e faz o commit no repositório correto |
| **Agrupamento de commits** | Você decide manualmente quais alterações ficam juntas | A IA analisa e agrupa os commits de forma adequada |

### Principais vantagens

- **Economia de tempo**: não é preciso escrever a mensagem de commit à mão; um clique basta para concluir o commit
- **Mais qualidade**: a geração usa o contexto das alterações de código, refletindo com mais precisão o que mudou
- **Estilo unificado**: segue automaticamente a especificação Conventional Commits, mantendo o histórico de commits organizado
- **Agrupamento inteligente**: a IA identifica alterações relacionadas e as organiza em vários commits adequados
- **Suporte a múltiplos repositórios**: em projetos gerenciados pelo monospecs, comita automaticamente as alterações no sub-repositório correto
- **Rastreabilidade**: acrescenta automaticamente o Co-Authored-By em vigor e permite personalizar o nome e o e-mail nas configurações de projeto ou globais

## Início rápido

### Acionar o recurso

Na aba Git do HagiCode, encontre o botão “Super Commit” e clique nele.

![Botão Super Commit](../../img/screenshots/product/git-super-commit/original.avif)

Esse botão fica em destaque na área de operações do Git, normalmente ao lado da operação de commit comum.

**Aviso importante**: o Super Commit atua sobre as alterações não commitadas do repositório selecionado (tanto os arquivos em stage quanto os que não estão em stage) e cria o commit de fato. Se quiser desfazer, use o próprio Git para isso.

O Super Commit atua sobre o repositório que está em foco na aba Git.

### Confirmação antes de iniciar

Ao clicar no botão, a execução não começa de imediato. Primeiro é aberta a gaveta "Confirmação do Super Commit", que mostra quantos repositórios têm alterações e permite confirmar as opções desta execução. Se o repositório selecionado não tiver alterações não commitadas, o botão **Super Commit** fica desativado e exibe o motivo *Super Commit needs uncommitted changes in this repository.*

![Gaveta de confirmação do Super Commit](../../img/screenshots/guides/super-commit-confirmation/original.avif)

A gaveta contém as seguintes opções:
- **Git Profile** (Perfil Git): obrigatório. Escolha um perfil Git salvo e válido. Ele é incluído no prompt da IA como o autor deste commit. Se não houver nenhum perfil válido, crie um primeiro em [Configurações do Git](/pt-BR/user-guide/settings#git).
- **Target branch strategy** (Estratégia de branch de destino): continuar na branch atual ou criar uma nova branch a partir dela. A nova branch pode usar o nome que você digitar (se o nome já existir, o botão de confirmação fica desativado e aparece a mensagem *Branch name already exists, choose another one*) ou um nome em kebab-case gerado pela IA com base nas alterações.
- **Push to remote after commit** (Enviar ao remoto após o commit): opcional. Na branch atual é feita uma verificação de segurança de fast-forward; em uma nova branch é feita a primeira publicação e a definição da branch upstream.
- **Git Pull --rebase Before Push** (Git pull --rebase antes do push): exige que o envio esteja ativado. Ela se aplica somente a *Keep current branch* (manter a branch atual) e não é executada quando você escolhe uma nova branch.
- **Signed-off-by** (somente nesta execução): quando ativado, esta execução gera a linha de rodapé Signed-off-by padrão do Git com base no Git Profile escolhido. O Padrão é definido nas configurações do Git; esta chave afeta apenas esta execução.
- **Co-Authored-By**: a forma de atribuição desta execução, veja [Atribuição de uma única execução](#atribuição-de-uma-única-execução) abaixo.
- **Execution Assignee** (Agent executor): permite indicar um Agent para esta execução; se não for indicado, é usado o executor reserva atual do Super Commit.
- **Confirm and Start Processing** (Confirmar e iniciar o processamento): após a confirmação, a tarefa continua em segundo plano e você pode fechar a gaveta para seguir trabalhando.

Recomendamos que, no primeiro uso, você confira o escopo dos repositórios, a branch de destino e as opções de envio antes de iniciar o processamento.

### Ver o resultado

Após a confirmação, a tarefa roda em segundo plano. Uma barra no topo da aba Git mostra o andamento da verificação do repositório e do início da tarefa. Quando a tarefa terminar, o commit já terá sido criado, e você pode conferir o resultado de uma das formas abaixo.

**Atenção**: o Super Commit executa o comando de commit do Git automaticamente, então você não precisa executar nenhum `git commit` manualmente. Para conferir o resultado, você pode:

1. Ver o histórico de commits gerado na aba Git
2. Usar `git log` no terminal para ver os detalhes do commit
3. Usar `git show <commit-hash>` para ver o conteúdo completo de um commit específico

## Funcionalidades em detalhe

### Lógica de análise da IA

O Super Commit analisa as suas alterações de código pelas seguintes etapas:

1. **Ler as alterações do diretório de trabalho**: o sistema coleta todos os arquivos modificados, adicionados e excluídos
2. **Analisar o conteúdo dos arquivos**: a IA entende em profundidade o que muda em cada arquivo
3. **Identificar a relação entre as alterações**: com base no conteúdo das alterações e nos caminhos dos arquivos, identifica quais alterações devem ser combinadas
4. **Gerar a estrutura de commits**: agrupa as alterações em vários commits lógicos, em que cada commit representa uma funcionalidade ou correção independente
5. **Escrever a mensagem de commit**: gera, para cada commit, uma descrição clara no padrão Conventional Commits

### Formato da mensagem de commit

A mensagem de commit gerada pela IA segue a especificação Conventional Commits, com o seguinte formato:

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**: tipo do commit (como feat, fix, docs, style, refactor, test, chore)
- **scope** (Escopo): área afetada pela mudança (opcional)
- **subject**: descrição curta da alteração
- **body**: explicação detalhada da alteração (opcional)
- **footer**: explicação de mudanças incompatíveis ou referências a issues (opcional)

Exemplo:
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### Suporte a sub-repositórios

Em projetos gerenciados pelo monospecs, o Super Commit consegue:

1. **Ler o .hagicode/monospecs.yaml**: identifica automaticamente todos os sub-repositórios configurados no projeto
2. **Associar os caminhos dos arquivos**: vincula cada arquivo alterado ao sub-repositório correspondente
3. **Agrupar por repositório**: separa as alterações por sub-repositório, garantindo que cada commit contenha apenas alterações de um único repositório
4. **Commitar separadamente**: cria um commit independente em cada sub-repositório, mantendo o histórico de cada repositório independente

Cada sub-repositório é tratado por uma sessão própria, cujo título começa com `ACC ·`. Dentro de um mesmo repositório, a IA ainda pode dividir as alterações em vários commits.

Por exemplo, se a sua modificação envolve os sub-repositórios `repos/frontend` e `repos/backend`, a IA irá:

- Analisar as alterações do frontend e gerar um commit para `repos/frontend`
- Analisar as alterações do backend e gerar um commit para `repos/backend`
- Garantir que as mensagens de commit dos dois repositórios reflitam com precisão as alterações de cada um

### Push e Pull --rebase

A opção **Push to remote after commit** da gaveta de confirmação define se o envio ao remoto acontece após o commit:

- **Branch atual**: antes do push é feita uma verificação de segurança de fast-forward. Se a branch remota já estiver à frente, a verificação falha e o push não é executado.
- **Nova branch criada**: é feita a primeira publicação, com a definição da branch upstream.
- **Git Pull --rebase Before Push**: antes do push, a branch atual é rebaseada sobre a branch upstream. Ela exige que o envio esteja ativado e se aplica somente a *Keep current branch* (manter a branch atual).

Os itens acima começam com estes valores nas configurações do Git: o envio após o commit vem desativado, e o Pull --rebase antes do push vem ativado, mas só tem efeito quando o envio está ativado. Por isso, por padrão, o Super Commit cria apenas commits locais e não faz push.

Os botões **Push**, **Pull** e **Rebase Upstream** da aba Git também executam essas operações separadamente. Antes do rebase, o diretório de trabalho precisa estar limpo; se houver conflitos durante o **Rebase Upstream**, o HagiCode interrompe o rebase e restaura o repositório. O **Pull --rebase** do Super Commit funciona de outra forma: quando o rebase falha, a execução não faz o push e o resultado informa que o push foi ignorado, junto com a mensagem de erro do Git. O Super Commit não interrompe o rebase, então o repositório pode ficar com um rebase em andamento. Resolva o conflito em um terminal ou execute `git rebase --abort`. Para o fluxo completo da aba Git, veja [Painel Git](/pt-BR/user-guide/git).

### Atribuição de uma única execução

O Super Commit acrescenta uma tag `Co-Authored-By` a cada commit gerado. A opção **Co-Authored-By** da gaveta de confirmação permite escolher, temporariamente, a forma dessa atribuição para esta execução:

| Forma | Efeito |
| --- | --- |
| **Default** (Padrão) | Usa a atribuição definida nas configurações, conforme as regras de resolução abaixo. |
| **Custom** (personalizada) | Usa o nome e o e-mail que você informar nesta execução, sem alterar nenhuma configuração. |
| **None** (nenhuma) | Os commits desta execução não recebem a tag `Co-Authored-By`. |

Para editar o Co-Authored-By é preciso ativar o DLC Turbo Engine. Sem ele, essa opção não pode ser editada na execução atual, e as opções padrão das configurações do Git também não podem ser editadas.

### Tag Co-Authored-By

O Super Commit acrescenta a cada commit gerado a tag `Co-Authored-By` em vigor. O commit Git interativo e o prompt de arquivamento do OpenSpec v1 também reutilizam as mesmas regras de resolução, de modo que a equipe precisa manter apenas um conjunto de configurações.

A ordem de prioridade é fixa:

1. **Configuração no nível do projeto**: a configuração Git local do repositório atual (`git config --local`)
2. **Configuração no nível global**: a configuração Git global do usuário atual (`git config --global`)
3. **Padrão embutido**: `Hagicode <noreply@hagicode.com>`

Se alguma camada não tiver `name` ou `email`, ou se o e-mail tiver um formato inválido, o sistema recorre diretamente à camada seguinte, sem gerar uma tag malformada.

O formato padrão de saída é:

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

Se quiser substituir a atribuição padrão em um repositório específico, execute na raiz do repositório:

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

Se quiser definir um valor padrão único para todos os repositórios, execute:

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

Depois que a configuração entrar em vigor, a tag gerada passa a ser:

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

Essa tag serve para:
- **Identificar colaboradores**: deixa claro que a IA participou deste commit
- **Seguir a convenção**: atende ao padrão do Git para registrar colaboração entre várias pessoas
- **Rastrear versões**: facilita acompanhar as versões de conteúdo gerado pela IA
- **Declarar direitos autorais**: em alguns projetos de código aberto, essa tag ajuda a atender aos requisitos de declaração de contribuição

Observações complementares:
- Se a mensagem do commit já contiver o mesmo `Co-Authored-By` resolvido no momento, o sistema não o acrescenta novamente
- Se a mensagem já contiver o `Co-Authored-By` de outros colaboradores, a atribuição da IA continua sendo acrescentada
- Recomendamos que a equipe combine primeiro a atribuição no nível do repositório e use a configuração global pessoal apenas como valor de reserva, evitando que o mesmo repositório tenha regras conflitantes

### Rodapé Signed-off-by

A opção **Signed-off-by** da gaveta de confirmação acrescenta à execução o rodapé `Signed-off-by` padrão do Git, com base no Git Profile escolhido. Ele é independente do `Co-Authored-By`, e os dois podem aparecer juntos na mesma mensagem de commit.

### Executar no Vault

No painel de detalhes de um [Vault](/pt-BR/user-guide/vault) há um botão **Super Commit**. Ao clicar, abre-se a gaveta de confirmação. Depois de confirmar, ele cria, para esse Vault, uma sessão cujo título começa com `ACC ·` e executa o commit nela.

### Linha de comando: hagi commit

Quando não quiser abrir a interface do HagiCode, ou quando o commit for conduzido por scripts e Agents, use o comando `hagi commit`. Ele realiza o mesmo trabalho Git do Super Commit, mas não cria uma sessão do Super Commit:

| Comando | Função |
| --- | --- |
| `hagi commit plan` | Somente leitura. Lista as alterações não commitadas, os agrupamentos sugeridos, o estilo dos commits recentes e as informações da branch. Não chama o backend nem altera o repositório. |
| `hagi commit apply --commits <file\|->` | Cria os commits a partir de um plano de commits em JSON fornecido por quem chama: valida o plano, cria a branch quando necessário, commita cada grupo conforme o plano e, se preciso, envia ao remoto. Aceita `--dry-run` para apenas validar. |
| `hagi commit auto` | O backend faz, em uma única chamada de IA, o agrupamento e a redação das mensagens de commit; em seguida, executa as mesmas verificações e operações Git do `apply`. Requer que o backend ofereça suporte à interface de plano de commits. |

Os resultados de `apply` e `auto` são exibidos no formato do bloco de resultado do Super Commit. Quando o resultado for `## Commits Incomplete` (commits incompletos), o código de saída é 30. As opções `--need-push` e `--pull-rebase` do `apply`, além de `--target-branch-mode` e `--target-branch-name`, correspondem, respectivamente, às opções de push, Pull --rebase e branch de destino descritas acima.

## Observações

### Limitações de uso

O recurso Super Commit tem as seguintes limitações:

1. **Dependência de rede**: é preciso estar conectado ao serviço de IA para usar o recurso; mantenha a conexão estável
2. **Tamanho dos arquivos**: para arquivos muito grandes ou para um grande volume de alterações, o processamento pode demorar mais
3. **Lógica complexa**: em alterações de regras de negócio extremamente complexas, a IA pode não compreender todo o contexto
4. **Git Profile**: antes de começar, é preciso ter pelo menos um Git Profile válido; caso contrário, o botão de confirmação fica indisponível
5. **Estado do repositório**: o Super Commit processa todas as alterações não commitadas do repositório selecionado, incluindo arquivos em stage e fora do stage. O agrupamento é decidido pela IA. Arquivos que nenhum grupo inclui não são commitados e permanecem no diretório de trabalho; quando o Agent faz o commit com `hagi commit apply`, o resultado mostra `## Commits Incomplete` e termina com o código de saída 30. Só adicione `--allow-partial` quando tiver certeza de que esses arquivos não devem ser commitados. Depois disso, eles aparecem apenas listados no resultado e deixam de contar como pendências
6. **Verificação de conteúdo sensível**: o Super Commit instrui o agente a fazer commit com `hagi commit`, e esse caminho verifica o conteúdo que será commitado. Por padrão, uma chave privada, um token em formato conhecido ou um arquivo `.env` com valores bloqueia o commit, e um valor que parece uma atribuição de segredo gera apenas um aviso. Para deixar passar um achado depois de confirmar que é seguro, use `hagi commit apply --allow <id>`, em que o id tem a forma `<regra>:<caminho>` e deve ser copiado de `findings` na saída de `hagi commit plan --json`. `--allow` libera apenas esse achado; se o id não corresponder a nenhum achado do plano, o comando falha com erro. Um repositório também pode alterar ou desativar regras em `.hagicode/git.yaml`. As verificações não reconhecem todas as credenciais, e não se aplicam se o agente ignorar a instrução e executar comandos do Git por conta própria. Revise você mesmo as alterações antes de enviá-las.

### Cenários não indicados

Nas situações abaixo, recomendamos fazer o commit manualmente em vez de usar o recurso de IA:

1. **Alterações sensíveis**: alterações críticas que envolvam segurança, privacidade ou conformidade
2. **Necessidade de descrição detalhada**: quando é preciso uma descrição de commit especialmente detalhada ou a referência a várias issues
3. **Correções urgentes**: quando é preciso corrigir um bug rapidamente e não há tempo para esperar o processamento da IA
4. **Revisão de código**: quando o fluxo de revisão da equipe pode exigir um formato específico de mensagem de commit
5. **Risco para reversão**: quando você não quer que a IA faça commits automaticamente e precisa manter alterações não commitadas para reverter

### Boas práticas

Para obter o melhor resultado do Super Commit, recomendamos seguir estas práticas:

1. **Mantenha as alterações focadas**: em cada commit, procure manter as alterações relacionadas entre si, evitando misturar modificações não relacionadas
2. **Comentários claros no código**: adicione comentários nos trechos-chave do código para ajudar a IA a entender a sua intenção
3. **Nomes de arquivo adequados**: use convenções de nomes claras, para que a IA identifique facilmente a finalidade de cada arquivo
4. **Revise periodicamente**: confira as mensagens de commit geradas pela IA e faça ajustes quando necessário
5. **Combine com commits manuais**: para commits de marcos importantes, considere escrever a mensagem manualmente

### Recomendações para obter melhores resultados

- **Commits em pequenos lotes**: use o recurso de IA quando o volume de alterações for moderado; para grandes volumes, processe em várias etapas
- **Commite com frequência**: faça commit logo após concluir uma unidade de funcionalidade, para evitar o acúmulo de alterações
- **Use nomes de variáveis descritivos**: nomes claros de variáveis e funções ajudam a IA a entender a intenção do código
- **Adicione comentários necessários**: em regras de negócio complexas, comentários ajudam a IA a compreender melhor o código

## Perguntas frequentes

### FAQ

**P: O Super Commit modifica o meu código?**

R: Não. Ele não altera o conteúdo dos arquivos. Ele lê as alterações, gera as mensagens de commit e cria os commits; se a opção de envio estiver marcada, também faz o push para o remoto.

**P: É possível alterar a mensagem de commit gerada?**

R: Sim. Depois que a IA cria o commit, você pode usar `git commit --amend` ou `git rebase` para alterar a mensagem.

**P: O uso do Super Commit é pago?**

R: Alterar o Co-Authored-By exige o DLC Turbo Engine, tanto em uma única execução quanto nas opções padrão das configurações do Git. As demais opções seguem as dicas exibidas na interface.

**P: O que preciso preparar para usar pela primeira vez?**

R: Certifique-se de que o projeto foi adicionado ao HagiCode, crie pelo menos um Git Profile em [Configurações do Git](/pt-BR/user-guide/settings#git) e verifique se o repositório tem alterações não commitadas.

**P: Quanto tempo leva para processar um grande volume de alterações?**

R: O tempo depende do número de alterações e da qualidade da conexão. Em geral, alterações comuns são concluídas em alguns segundos a algumas dezenas de segundos.

**P: O que fazer se a mensagem de commit gerada pela IA não estiver correta?**

R: Você pode editar a mensagem manualmente ou, na próxima vez, otimizar os nomes e os comentários do código para ajudar a IA a entendê-lo melhor.

**P: É possível usar o Super Commit para commitar arquivos em stage?**

R: Sim. A IA analisa tanto as alterações em stage quanto as que não estão em stage. Antes de commitar, recomendamos colocar em stage os arquivos relacionados para obter um agrupamento mais preciso.

### Solução de problemas

**Problema: nada acontece depois de clicar no botão**

- O botão **Super Commit** fica desativado e exibe *Super Commit needs uncommitted changes in this repository.*: o repositório selecionado não tem alterações não commitadas, então o Super Commit não é iniciado.
- Aparece *the repository status could not be read* (não foi possível ler o status do repositório): verifique se o caminho do repositório existe e se ele é um repositório Git válido.
- O botão de confirmação da gaveta está indisponível: crie ou corrija o Git Profile em [Configurações do Git](/pt-BR/user-guide/settings#git).

**Problema: o processamento demora demais**

- Verifique a quantidade e o tamanho dos arquivos alterados
- Confirme que a conexão de rede está estável
- A tarefa roda em segundo plano, então você pode fechar a gaveta e continuar trabalhando; quando houver muitas alterações, recomendamos fazer commits em lotes

**Problema: é exibida a solicitação para criar um Git Profile**

- Crie pelo menos um Git Profile em [Configurações do Git](/pt-BR/user-guide/settings#git) e confirme que ele não está no estado *Needs attention* (precisa de atenção).

**Problema: a tag Co-Authored-By não aparece depois do commit**

- Use `git log --format=full` para ver a mensagem completa do commit
- Confirme que o commit foi gerado pelo recurso de IA
- Commits editados manualmente não incluem essa tag
- Se a configuração no nível do projeto não for válida, o sistema recorre automaticamente à configuração global ou à atribuição padrão
