# Alfred no Mapa do Inglês

O chat envia a mensagem e o estado pedagógico à função POST de TanStack Start. O modo padrão funciona com o código e os materiais do projeto, sem rede externa, Supabase ou credenciais. O perfil, a tela de entrada e as permissões do Plano Fluência continuam sob responsabilidade do aplicativo. O estado enviado pelo cliente serve exclusivamente à prática e jamais deve autorizar compras, áudio premium ou serviços pagos.

## Fluxo da aula

O motor normaliza acentos e pontuação, reconhece pedidos do catálogo, procura expressões compostas nos índices de assuntos e recupera traduções nas duas direções. A correspondência aproximada admite pequenas diferenças em termos compostos. Uma resposta esperada tem prioridade sobre a abertura de outra atividade. O professor registra o tema, exercício, alternativas aceitas, tentativas, fila de desafios, dificuldade, erros por tema e conteúdos visitados. Uma dúvida curta ou tradução pode ser respondida entre tentativas.

A memória recente fica no aparelho por nome de entrada. Nomes iguais no mesmo navegador compartilham essa memória. O backup antigo continua cobrindo o perfil e os exercícios originais. O chat guarda até 32 mensagens para reabertura e oferece a opção Nova conversa.

## Onde editar

| Arquivo | Alteração |
| --- | --- |
| src/lib/teacher-lessons.ts | Adicione uma lição com id estável, aliases específicos, explicação, exemplos bilíngues, pergunta, resposta, variantes e dica. |
| src/lib/alfred/engine.ts | Amplie os assuntos avançados, a busca, as intenções, as regras de correção e os geradores de exercícios. Uma correção contém padrão, substituição e explicação. Teste frases corretas próximas antes de incluir a regra. |
| src/lib/alfred/material.ts | Edite os diálogos, o tom, as tarefas de escrita e as instruções de pronúncia. O separador vertical indica uma nova fala do professor em outro turno. |
| src/lib/command-catalog.ts | Contém os pedidos exibidos ao estudante. Ao reordenar um grupo, atualize a correspondência de mesma posição no motor ou no material e acrescente um teste de finalidade. |
| src/lib/speech-practice.ts | Frases bilíngues e palavras com pronúncia aproximada por categoria. |
| src/lib/teacher-map-catalog.json | Conteúdo transcrito por nível e página. Use apenas material conferido. |
| src/lib/teacher.ts | Validação da mensagem e do contexto, limite de requisições e chamada ao provedor. |
| src/lib/alfred/provider.server.ts | Interface TeacherProvider, implementação local e adaptador opcional de chat completions. |
| src/routes/index.tsx | Envio do chat, persistência local e apresentação das respostas. |
| src/test/alfred.test.ts e src/test/alfred-navigation.test.tsx | Testes do motor e fluxo pelas abas. |

## Inventário conferido

| Nível | Mapas |
| --- | ---: |
| A1 | 73 |
| A2 | 94 |
| B1 | 107 |
| B2 | 101 |
| C1 | 86 |
| C2 | 62 |

As 523 páginas dos níveis e 60 páginas complementares totalizam 583. O JSON contém 5.062 pares cadastrados, contando ocorrências. O treino de fala contém 34 categorias, 823 frases e 431 entradas de palavra com tradução e pronúncia aproximada. O chat reutiliza 25 lições existentes e acrescenta sete assuntos, além de atividades dos 200 comandos e oito atalhos.

## Configuração futura no servidor

O modo local é o padrão. Para retornar a ele, defina TEACHER_MODE=local. A chave de entrada do aluno jamais deve ser usada como segredo de provedor. O adaptador externo foi preparado para uma API compatível com chat completions. Outros protocolos, incluindo integrações nativas de Gemini ou Anthropic, precisam de um adaptador que implemente TeacherProvider.

Em uma ativação futura, configure TEACHER_MODE=external, AI_PROVIDER=compatible, AI_BASE_URL (base HTTPS, incluindo a versão quando necessária), AI_MODEL, AI_API_KEY (segredo do ambiente servidor) e, opcionalmente, AI_TIMEOUT (milissegundos, padrão 8000). Nunca use o prefixo VITE_ nessas configurações. O adaptador reformula explicações locais elegíveis. A avaliação das respostas e a progressão continuam no motor. Falha, tempo excedido ou configuração incompleta fazem o motor entregar o resultado local. Nenhuma chave foi cadastrada e nenhuma API real foi testada. Antes de habilitar consumo pago, associe a chamada a uma autorização real de servidor e defina limites de custo no provedor.

A função local aceita até 5.000 caracteres por mensagem e limita as chamadas por endereço observado e por instância. Quando o runtime não fornece IP, o grupo de limite é compartilhado. O limite em memória não constitui cota global entre réplicas.

## Validação e limites

Execute npm test, npx tsc --noEmit e npm run build. O build também verifica os hashes das 583 imagens e a presença das miniaturas. A suíte exercita os 200 textos de comando e verifica roteamento e resposta. Isso não mede qualidade pedagógica de toda resposta aberta. Cobre as 34 categorias de fala, traduções nos seis níveis, reformulações, grafias aproximadas, mudanças de assunto, dicas, oito atalhos, respostas certas e erradas, revisão de contexto e uso sem rede externa. O teste de navegação abre as seis abas e envia um comando pela interface.

Foram corrigidos conflitos entre conversação e conteúdo gramatical em verbos do passado, phrasal verbs e conectores. O motor depende de traduções cadastradas e modelos de atividade. Frases livres podem receber um pedido de contexto. A correção cobre padrões delimitados e mantém incerteza nos demais casos. Os diálogos têm um número finito de etapas. Não há avaliação acústica nem sincronização de conversa entre dispositivos.

## Reversão

Antes da aprovação, a branch principal continua com a versão anterior. Depois de eventual integração, use git revert no commit de implementação (ou git revert -m 1 no merge, conforme o histórico). Faça o build e teste novamente antes de publicar a reversão. Preserve o histórico usado pela sincronização Lovable.
