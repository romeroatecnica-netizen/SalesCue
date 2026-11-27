import { LocalizedScenario, ScenarioId } from '../../types/salescue';

export const SCENARIOS_PT: Record<ScenarioId, LocalizedScenario> = {
  s01: {
    title: 'Risco de Champion Único',
    account: 'Plataforma Logística B2B · $84k ARR · Gerente de Operações',
    situation:
      'Seu patrocinador em Operações adora o produto e promete assinatura na sexta-feira, mas você nunca falou com o VP de Operações nem com Finanças, que aprovam o orçamento.',
    cuePrompt: 'Qual decisão estratégica protege o negócio sem afastar seu champion?',
    hint: 'Valorize seu champion preparando juntos um resumo de ROI para os decisores.',
    options: [
      'Enviar e-mail direto ao CFO sem avisar o champion para acelerar a aprovação.',
      'Propor ao champion co-apresentar uma call de 20 minutos de ROI com Finanças antes do pedido.',
      'Enviar o contrato final imediatamente para que o champion encaminhe para assinatura.',
      'Oferecer 15% de desconto até sexta-feira para criar urgência interna.',
    ],
    impact: {
      trust: 'Constrói credibilidade executiva mantendo seu champion como protagonista interno.',
      margin: 'Evita descontos prematuros para forçar urgência artificial.',
      progression: 'Revela bloqueios reais de orçamento ou compras antes do fim do trimestre.',
      summary: 'Co-liderar o alinhamento executivo cria múltiplos contatos com transparência e reduz risco de previsão.',
    },
  },
  s02: {
    title: 'Negócio Fora do ICP com Margem Baixa',
    account: 'Rede Varejista Regional · $32k ARR · ERP Sob Medida',
    situation:
      'Um prospect fora do perfil ideal exige integrações de ERP personalizadas e suporte 24/7 pelo preço do plano inicial para ajudar a bater sua meta trimestral.',
    cuePrompt: 'Qual decisão de estratégia comercial protege melhor a saúde do negócio?',
    hint: 'Compare margem bruta de longo prazo e esforço de engenharia contra receita pontual.',
    options: [
      'Aceitar o preço inicial e absorver o desenvolvimento customizado para bater a cota.',
      'Prometer os recursos customizados verbalmente e renegociar na renovação.',
      'Separar a licença padrão de honorários fechados de implantação, ou desqualificar se não fechar a conta.',
      'Igualar o orçamento removendo cláusulas de SLA sem documentar a troca.',
    ],
    impact: {
      trust: 'Limites claros de preço constroem relação profissional desde o primeiro dia.',
      margin: 'Evita margem bruta negativa e protege capacidade técnica para contas ideais.',
      progression: 'Testa a disposição real do cliente em financiar escopo sob medida.',
      summary: 'Disciplina comercial exige precificar escopo customizado ou recusar receita destrutiva.',
    },
  },
  s03: {
    title: 'Substituir um Fornecedor Consolidado',
    account: 'Grupo Industrial · $145k ARR · Fornecedor Legado há 4 Anos',
    situation:
      'O comprador reconhece que o sistema atual é lento, mas afirma que "trocar agora não compensa o desgaste operacional".',
    cuePrompt: 'Como estruturar a estratégia comercial para vencer a inércia?',
    hint: 'Quantifique o custo mensurável de manter a ferramenta atual pelos próximos 12 meses.',
    options: [
      'Quantificar o Custo da Inação anual (horas manuais, retrabalho, atrasos) contra uma transição em fases.',
      'Enviar uma matriz comparativa de 40 linhas detalhando cada diferença de tela.',
      'Cortar seu preço anual em 30% abaixo da renovação do concorrente atual.',
      'Alertar o comprador de que o fornecedor atual está ficando obsoleto.',
    ],
    impact: {
      trust: 'Quantificação consultiva posiciona você como conselheiro de negócios.',
      margin: 'Mantém a conversa ancorada em ganho operacional e não em guerra de preços.',
      progression: 'Cria mandato financeiro interno para superar a resistência à mudança.',
      summary: 'Fornecedores atuais raramente perdem para listas de funções; perdem quando o Custo da Inação supera a troca.',
    },
  },
  s04: {
    title: 'Filial Pedindo Desconto Global Isolado',
    account: 'Holding Farmacêutica Global · Conta Matriz $210k · Filial UE',
    situation:
      'Uma filial regional pede um contrato pequeno isolado aplicando a tabela global da matriz, contornando a área corporativa de Compras.',
    cuePrompt: 'Qual postura protege a economia global da conta?',
    hint: 'Proteja a integridade da tabela global oferecendo caminho limpo para consolidação.',
    options: [
      'Conceder a tarifa global para 20 usuários para ganhar rápido na região.',
      'Recusar qualquer cotação até que a matriz assine um aditivo global.',
      'Criar um acordo paralelo informal com desconto válido por seis meses.',
      'Cotar a tabela regional padrão com crédito documentado caso seja integrada ao contrato global.',
    ],
    impact: {
      trust: 'Respeita a governança de compras da matriz com regras previsíveis.',
      margin: 'Evita contaminação tarifária nas futuras renovações globais.',
      progression: 'Permite avanço imediato da filial incentivando consolidação.',
      summary: 'Crédito documentado de consolidação preserva integridade de preço sem travar adoção regional.',
    },
  },
  s05: {
    title: 'Congelamento de Gastos pelo CFO',
    account: 'Scale-up FinTech · $190k ARR · Revisão Executiva Final',
    situation:
      'Duas semanas antes da assinatura, o CFO anuncia congelamento de software salvo projetos com retorno líquido de caixa em até dois trimestres.',
    cuePrompt: 'Qual estratégia executiva mantém a iniciativa aprovada?',
    hint: 'Reposicione a compra de gasto novo para consolidação de fornecedores e economia de caixa.',
    options: [
      'Oferecer 6 meses grátis para adiar a cobrança ao próximo ano fiscal.',
      'Co-elaborar um memorando de 1 página para o CFO mostrando consolidação e payback líquido em 5 meses.',
      'Pedir ao champion para pressionar o CEO a anular a regra do CFO.',
      'Fatiar o contrato em três faturas menores abaixo da alçada do CFO.',
    ],
    impact: {
      trust: 'Falar a língua financeira de alocação de capital conquista apoio executivo.',
      margin: 'Preserva o valor integral do contrato sem doar seis meses grátis.',
      progression: 'Converte o bloqueio em exceção priorizada com números concretos.',
      summary: 'Congelamentos cortam supérfluos e aceleram projetos que se pagam no curto prazo.',
    },
  },
  s06: {
    title: 'Conflito de Canal em Licitação Enterprise',
    account: 'Concessionária de Energia · $260k · Parceiro Integrador Registrado',
    situation:
      'Um integrador registrou esta oportunidade há três meses, mas o cliente procura seu time direto pedindo cotação direta para "evitar margem do parceiro".',
    cuePrompt: 'Qual decisão preserva a receita sustentável de canais?',
    hint: 'Vendas diretas que quebram a confiança do parceiro destroem seu multiplicador de pipeline.',
    options: [
      'Cotar direto imediatamente para garantir a venda e excluir o parceiro.',
      'Dar desconto direto sigiloso e dizer ao parceiro que o negócio esfriou.',
      'Honrar o registro do parceiro, alinhar seu valor de implantação e estruturar co-venda transparente.',
      'Exigir que o parceiro abra mão de toda sua margem.',
    ],
    impact: {
      trust: 'Demonstra integridade firme perante parceiros e grandes contas.',
      margin: 'Separa claramente licença de software e serviços de implantação.',
      progression: 'Mantém a capacidade técnica do parceiro essencial ao sucesso do projeto.',
      summary: 'Proteger parceiros registrados preserva seu canal recorrente e evita conflitos destrutivos.',
    },
  },
  s07: {
    title: 'Abordagem Outbound Baseada em Gatilho',
    account: 'Marketplace E-Commerce · Expansão Série C · VP Supply Chain',
    situation:
      'A empresa-alvo anunciou dois novos centros logísticos na Europa. Você tem uma janela curta de contato com o VP de Supply Chain.',
    cuePrompt: 'Qual abertura conquista uma conversa real de descoberta?',
    hint: 'Conecte o fato público específico a um gargalo operacional concreto.',
    options: [
      'Relacionar os dois novos centros europeus ao risco de ruptura e perguntar como conciliam estoque regional.',
      'Enviar apresentação institucional de quatro parágrafos com três folhetos.',
      'Pedir 15 minutos "para conhecer suas prioridades de supply chain no trimestre".',
      'Abrir com desconto limitado de 20% na implantação.',
    ],
    impact: {
      trust: 'Pesquisa precisa mostra preparo executivo logo na primeira linha.',
      margin: 'Ancora a conversa em redução de risco em vez de desconto.',
      progression: 'Desperta interesse genuíno e garante reunião qualificada.',
      summary: 'Boa prospecção conecta um evento verificável a uma dor operacional específica.',
    },
  },
  s08: {
    title: 'Pedido Prematuro de Demonstração',
    account: 'Plataforma RH SaaS · $48k Potencial · Lead Inbound',
    situation:
      'Aos cinco minutos da primeira chamada, o comprador diz: "Estamos sem tempo — pode compartilhar a tela e mostrar o painel?".',
    cuePrompt: 'Qual tática mantém o controle da descoberta sem soar rígido?',
    hint: 'Concorde em mostrar logo, mas peça 3 minutos para duas perguntas de calibração.',
    options: [
      'Iniciar imediatamente uma demonstração genérica de 35 minutos.',
      'Recusar mostrar o sistema até que responda 15 perguntas de qualificação.',
      'Perguntar qual o orçamento máximo antes de compartilhar a tela.',
      'Confirmar que mostrará a plataforma em 3 minutos após duas perguntas para focar no fluxo exato deles.',
    ],
    impact: {
      trust: 'Respeita o tempo do comprador mantendo postura consultiva.',
      margin: 'Evita demos genéricas que transformam o produto em commodity.',
      progression: 'Descobre a dor real para que a demonstração acerte o alvo.',
      summary: 'Uma calibração rápida transforma pedidos apressados em descoberta direcionada.',
    },
  },
  s09: {
    title: 'Critérios de RFP Influenciados por Rival',
    account: 'Seguradora · $110k ARR · Concorrência',
    situation:
      'Na descoberta, você nota na lista de requisitos um item de nicho escrito quase exatamente como o slogan de seu principal concorrente.',
    cuePrompt: 'Como investigar e reancorar os verdadeiros critérios de compra?',
    hint: 'Pergunte pelo risco operacional por trás do item em vez de atacar o rival.',
    options: [
      'Apontar que o concorrente claramente redigiu aquele item.',
      'Perguntar qual incidente operacional tornou o requisito crítico e qual resultado mensurável esperam.',
      'Prometer entregar exatamente aquela função no roadmap em 60 dias.',
      'Ignorar o item e falar apenas dos seus próprios diferenciais.',
    ],
    impact: {
      trust: 'Curiosidade serena revela se o critério é real ou copiado sem gerar defesa.',
      margin: 'Evita promessas caras de roadmap por um item cosmético.',
      progression: 'Permite reorientar a avaliação para resultados reais de negócio.',
      summary: 'Explorar o porquê de requisitos direcionados expõe listas emprestadas e reabre a disputa.',
    },
  },
  s10: {
    title: 'Reativar um Lead Silencioso',
    account: 'Rede de Clínicas HealthTech · $62k ARR · 3 Semanas Sem Resposta',
    situation:
      'Após uma boa primeira conversa, a Diretoria de Operações parou de responder a dois e-mails de acompanhamento durante três semanas.',
    cuePrompt: 'Qual tática obtém uma resposta sincera de status?',
    hint: 'Entregue um dado útil ligado à meta citada e deixe seguro dizer "agora não".',
    options: [
      'Enviar um curto "Subindo este e-mail para o topo da sua caixa".',
      'Oferecer desconto válido só até sexta-feira para pressionar.',
      'Compartilhar um benchmark relevante sobre o gargalo citado e perguntar se as prioridades mudaram.',
      'Escalar imediatamente ao CEO relatando que o time parou de responder.',
    ],
    impact: {
      trust: 'Relevância sem pressão preserva respeito e convida à franqueza.',
      margin: 'Evita oferecer descontos gratuitos a contatos silenciosos.',
      progression: 'Esclarece se o negócio segue ativo, adiado ou encerrado.',
      summary: 'Valor direcionado aliado à liberdade de encerrar supera qualquer "só passando para cobrar".',
    },
  },
  s11: {
    title: 'Atrito Político Entre Áreas',
    account: 'Telecom Enterprise · $320k ARR · TI vs. Operações Comerciais',
    situation:
      'Operações Comerciais quer analítica ágil já, enquanto Segurança/TI prefere construir internamente e trava o projeto nos bastidores.',
    cuePrompt: 'Como diagnosticar e resolver esse desalinhamento na descoberta?',
    hint: 'Ouça em separado as preocupações de governança da TI antes de alinhar critérios comuns.',
    options: [
      'Explorar com TI os riscos de governança e alinhar ambas as áreas em uma carta conjunta de sucesso.',
      'Tomar partido aberto de Operações Comerciais e pedir que passem por cima da TI.',
      'Enviar um PDF técnico de arquitetura para TI sem entender suas metas.',
      'Cortar drasticamente o escopo para tentar excluir a TI.',
    ],
    impact: {
      trust: 'Ouvir a pressão de governança da TI transforma um bloqueador em co-arquiteto.',
      margin: 'Evita paralisações caras no meio do projeto e preserva o escopo.',
      progression: 'Constrói critérios unificados necessários para aprovação executiva.',
      summary: 'Grandes vendas travam entre silos; alinhamento precoce neutraliza vetos silenciosos.',
    },
  },
  s12: {
    title: 'Conquistar Acesso ao Decisor Econômico',
    account: 'Operador Global de Fretes · $240k ARR · Diretor de Logística',
    situation:
      'Seu contato Diretor conduz todas as reuniões e evita apresentar o CCO: "Quando o preço estiver fechado, eu mesmo apresento internamente".',
    cuePrompt: 'Qual tática garante acesso direto ao Decisor Econômico?',
    hint: 'Posicione o encontro executivo como validação conjunta de hipóteses, não auditoria do contato.',
    options: [
      'Exigir reunião com o CCO como condição obrigatória para enviar preços.',
      'Abordar o CCO no LinkedIn contornando o Diretor.',
      'Enviar tabela PDF esperando que o Diretor defenda o valor sozinho.',
      'Propor sessão executiva de 15 minutos onde o Diretor lidera a narrativa estratégica junto com você.',
    ],
    impact: {
      trust: 'Destaca seu champion diante do CCO e fortalece sua imagem interna.',
      margin: 'Valida premissas de valor antes de ancorar condições comerciais.',
      progression: 'Garante patrocínio executivo preservando lealdade do champion.',
      summary: 'Champions abrem portas executivas quando a reunião amplia sua visibilidade interna.',
    },
  },
  s13: {
    title: 'Objeção: "Vocês São 20% Mais Caros"',
    account: 'SaaS Mid-Market · $54k ARR · Head de Revenue Ops',
    situation:
      'O comprador prefere sua solução, mas diz: "Sua proposta anual está 20% acima do Concorrente B; preciso de motivos para não escolher o mais barato".',
    cuePrompt: 'Como responder defendendo preço e margem?',
    hint: 'Isole o que esses 20% compram em redução de risco, velocidade ou receita líquida.',
    options: [
      'Dividir a diferença imediatamente e dar 10% de desconto.',
      'Desqualificar o Concorrente B como ferramenta inferior de baixo custo.',
      'Reconhecer a diferença, isolar fatores de custo total e quantificar o ganho líquido de ROI.',
      'Adicionar horas ilimitadas de consultoria grátis até parecer menor.',
    ],
    impact: {
      trust: 'Raciocínio financeiro calmo equipa o comprador para defender sua escolha.',
      margin: 'Protege tabela oficial contra concessões reflexas.',
      progression: 'Desloca o comitê do preço nominal para retorno ajustado ao risco.',
      summary: 'Não defenda preço com adjetivos; quantifique quanto custa o risco da opção mais barata.',
    },
  },
  s14: {
    title: 'A Esquiva "Me Mande a Proposta"',
    account: 'Distribuidora Industrial · $68k ARR · Líder de Compras',
    situation:
      'Ao fim de uma conversa curta, o prospect diz: "Ótimo — me envie uma proposta formal por e-mail e analisamos semana que vem".',
    cuePrompt: 'Qual resposta evita que sua proposta desapareça sem retorno?',
    hint: 'Vincule o envio da proposta a uma revisão agendada de 15 minutos e critérios claros.',
    options: [
      'Dizer "Claro, envio hoje à noite!" e cobrar por e-mail semana que vem.',
      'Confirmar os dois critérios decisivos e agendar 15 minutos para revisar juntos antes do envio.',
      'Mandar apenas uma faixa aproximada por mensagem.',
      'Recusar enviar qualquer documento sem assinatura prévia de NDA.',
    ],
    impact: {
      trust: 'Demonstra profissionalismo e evita premissas erradas no escopo.',
      margin: 'Evita enviar números soltos expostos a comparação pura de preço.',
      progression: 'Garante próximo passo datado no calendário.',
      summary: 'Proposta sem reunião de revisão marcada e critérios claros raramente é lida como planejado.',
    },
  },
  s15: {
    title: 'Objeção: "Já Construímos Internamente"',
    account: 'Corretora Financeira · $135k ARR · VP de Engenharia',
    situation:
      'O VP de Engenharia contesta: "Nosso time criou scripts internos que cobrem 70% do fluxo; por que pagar por uma plataforma externa?".',
    cuePrompt: 'Como tratar o dilema construir vs. comprar de modo construtivo?',
    hint: 'Reconheça o trabalho técnico e quantifique manutenção contínua e custo de oportunidade.',
    options: [
      'Valorizar o desenvolvimento interno e quantificar horas de manutenção e custo de oportunidade dos 30% restantes.',
      'Apontar falhas de arquitetura e dívida técnica dos scripts caseiros.',
      'Cortar a licença em 40% para competir com custo de servidores.',
      'Concordar e pedir que liguem se os scripts quebrarem.',
    ],
    impact: {
      trust: 'Respeitar o orgulho da engenharia evita postura defensiva.',
      margin: 'Compara licença contra custo real de engenheiros seniores presos em manutenção.',
      progression: 'Abre análise objetiva entre sustentar ferramenta interna ou focar no core business.',
      summary: 'Soluções caseiras parecem gratuitas em licença, mas custam caro em capacidade de engenharia.',
    },
  },
  s16: {
    title: 'Receio com Risco de Migração',
    account: 'Rede de Saúde Multissede · $115k ARR · Direção de Operações',
    situation:
      'O comprador concorda que seu sistema é superior, mas hesita: "A equipe está sobrecarregada neste trimestre; migrar pode travar a operação".',
    cuePrompt: 'Qual tática reduz a ansiedade de implantação sem dar desconto?',
    hint: 'Mitigue o risco operacional com piloto em fases e marcos dedicados.',
    options: [
      'Oferecer 25% de desconto para compensar a carga interna.',
      'Garantir sem detalhes que a migração "leva só uma tarde sem esforço".',
      'Sugerir adiar toda a decisão para o próximo ano.',
      'Propor piloto em fases sem paradas em uma unidade com marcos de onboarding e critérios claros.',
    ],
    impact: {
      trust: 'Garantias operacionais concretas mostram compromisso pós-venda.',
      margin: 'Resolve objeção de execução com método em vez de desconto.',
      progression: 'Reduz risco percebido permitindo iniciar ainda neste trimestre.',
      summary: 'Objeções operacionais pedem provas operacionais; implantação em fases supera descontos.',
    },
  },
  s17: {
    title: 'Compras Exige Três Cotações pelo Menor TCO',
    account: 'Autopeças Tier-1 · $290k ARR · Compras Estratégicas',
    situation:
      'Compras entra na reta final: "A política exige três propostas e vence o menor Custo Total de Propriedade (TCO)".',
    cuePrompt: 'Como atuar com Compras sem virar leilão de preço unitário?',
    hint: 'Amplie a equação de TCO com velocidade de implantação, redução de erros e SLA.',
    options: [
      'Baixar seu preço abaixo do concorrente mais barato e tentar recuperar depois.',
      'Entregar modelo transparente de TCO somando tempo de implantação, prevenção de falhas e SLA ao valor da licença.',
      'Recusar participar de processos formais de compras.',
      'Contornar Compras e pedir ao VP para assinar sem pedido oficial.',
    ],
    impact: {
      trust: 'Usar o modelo de TCO gera credibilidade imediata com Compras.',
      margin: 'Protege preço unitário levando o foco ao valor total.',
      progression: 'Dá a Compras base documentada para aprovar o parceiro de maior retorno.',
      summary: 'Vence-se Compras ajudando a definir todas as variáveis reais do TCO, não cortando margem.',
    },
  },
  s18: {
    title: 'Gargalo de Segurança e Jurídico no Fim do Trimestre',
    account: 'Energia Regulada · $225k ARR · CISO e Jurídico',
    situation:
      'Seu patrocinador quer entrar no ar mês que vem, mas alerta: "Segurança e Jurídico costumam levar 8 semanas para aprovar novos SaaS".',
    cuePrompt: 'Qual tática executiva encurta o ciclo de conformidade?',
    hint: 'Rode a validação de segurança e DPA em paralelo ao fechamento comercial.',
    options: [
      'Esperar fechar 100% do preço antes de acionar Segurança ou Jurídico.',
      'Pedir ao champion para pressionar o Jurídico a pular a revisão.',
      'Enviar imediatamente pacote SOC 2/ISO e DPA padrão para rodar compliance em paralelo ao escopo final.',
      'Oferecer grande desconto de fim de mês se o Jurídico assinar em 5 dias.',
    ],
    impact: {
      trust: 'Documentação pronta dá segurança imediata a CISO e advogados.',
      margin: 'Evita descontos desesperados causados por atrasos previsíveis.',
      progression: 'Elimina filas sequenciais rodando comercial e jurídico juntos.',
      summary: 'Paralelizar Segurança e Jurídico cedo evita travamentos de 8 semanas na linha de chegada.',
    },
  },
  s19: {
    title: 'Concessão Estruturada de Reciprocidade',
    account: 'Rede de Agências de Mídia · $78k ARR · Chamada Final',
    situation:
      'Minutos antes da assinatura, o comprador pede: "Conseguem reduzir 12% no primeiro ano para caber no orçamento deste trimestre?".',
    cuePrompt: 'Qual tática de fechamento protege margem e garante contrapartida?',
    hint: 'Nunca dê concessão unilateral; troque ajuste limitado por compromisso firme.',
    options: [
      'Trocar ajuste limitado de 6% por contrato de 24 meses e pagamento anual antecipado.',
      'Aprovar os 12% na hora para fechar hoje.',
      'Dizer "Não damos desconto nunca" e encerrar a chamada.',
      'Reduzir 12% cortando silenciosamente o SLA de suporte.',
    ],
    impact: {
      trust: 'Reciprocidade justa transmite seriedade comercial.',
      margin: 'Melhora fluxo de caixa e LTV cortando o desconto pedido pela metade.',
      progression: 'Destrava a assinatura com termos equilibrados.',
      summary: 'Toda concessão deve comprar valor de volta: prazo maior, pagamento antecipado ou compromisso de volume.',
    },
  },
  s20: {
    title: 'Transformar "Sim" Verbal em Plano Mútuo',
    account: 'Varejo Tecnológico · $92k ARR · VP Digital',
    situation:
      'O VP afirma animado: "Escolhemos vocês! Mandem tudo e vamos mirar entrar no ar no mês que vem".',
    cuePrompt: 'Qual disciplina evita atrasos após o "sim" verbal?',
    hint: 'Planeje de trás para frente a partir da data de entrada com donos e datas claras.',
    options: [
      'Comemorar, enviar o contrato por e-mail e cobrar em duas semanas.',
      'Oferecer bônus se devolverem o PDF assinado em 24 horas.',
      'Avisar que a agenda de implantação vai lotar se não assinarem hoje à noite.',
      'Construir juntos um Plano de Ação Mútuo datado de trás para frente cobrindo Jurídico, TI e Finanças.',
    ],
    impact: {
      trust: 'Mostra rigor operacional focado no sucesso do lançamento do cliente.',
      margin: 'Dispensa pressões artificiais que desgastam a relação.',
      progression: 'Expõe etapas ocultas de aprovação enquanto o impulso está alto.',
      summary: 'Um "sim" verbal é apenas marco intermediário; um Plano de Ação Mútuo datado garante a assinatura.',
    },
  },
  s21: {
    title: 'Ultimato de -25% no Fim do Trimestre',
    account: 'Operador Logístico Enterprise · $180k ARR · Compras',
    situation:
      'No dia 28 do trimestre, Compras escreve: "Nosso VP assina amanhã apenas com 25% de corte anual. Caso contrário, fica para o próximo trimestre".',
    cuePrompt: 'Como defender o ACV sob pressão artificial de prazo?',
    hint: 'Mantenha o valor unitário firme e ajuste escopo ou cronograma se o teto for real.',
    options: [
      'Aceitar os 25% imediatamente para faturar antes da meia-noite do dia 30.',
      'Manter preço unitário firme e propor entrada escalonada de licenças para caber no teto atual.',
      'Responder irritado acusando Compras de má-fé.',
      'Cortar 25% no primeiro ano e dobrar o reajuste na renovação sem destacar.',
    ],
    impact: {
      trust: 'Firmeza serena prova que sua tabela é real e evita jogos futuros.',
      margin: 'Preserva valor unitário para futuras expansões.',
      progression: 'Dá saída viável ao orçamento limitado sem destruir margem.',
      summary: 'Com teto orçamentário real, flexibilize escopo ou ritmo — nunca seu preço unitário.',
    },
  },
  s22: {
    title: 'Escopo Extra nas Revisões Finais de Contrato',
    account: 'SaaS Enterprise · $150k ARR · Redlines Finais',
    situation:
      'Nas revisões finais jurídicas, o comprador inclui dois módulos analíticos sob medida e workshops extras sem custo adicional no anexo.',
    cuePrompt: 'Como proteger escopo e margem sem travar a assinatura?',
    hint: 'Mantenha o contrato principal no prazo e isole os extras em uma Fase 2 precificada.',
    options: [
      'Assinar como está para não arriscar a meta do trimestre.',
      'Devolver todo o contrato ao início e parar o jurídico.',
      'Confirmar entregas principais no valor acordado e isolar os novos módulos em aditivo opcional de Fase 2.',
      'Deixar o texto vago para discutir escopo depois da assinatura.',
    ],
    impact: {
      trust: 'Clareza prévia evita conflitos pesados na entrega pós-venda.',
      margin: 'Impede erosão silenciosa por serviços não remunerados.',
      progression: 'Mantém a assinatura principal no prazo e cria trilha de expansão.',
      summary: 'Isolar demandas tardias na Fase 2 preserva velocidade de assinatura e rentabilidade.',
    },
  },
  s23: {
    title: 'Troca de Patrocinador Executivo na Reta Final',
    account: 'Grupo Financeiro · $310k ARR · Novo COO Recém-Contratado',
    situation:
      'Na aprovação final, um novo COO congela todos os contratos pendentes por 30 dias para revisar alinhamento estratégico.',
    cuePrompt: 'Qual ação executiva conquista rapidamente o novo patrocinador?',
    hint: 'Entregue resumo enxuto ligando métricas validadas às prioridades de 90 dias do novo COO.',
    options: [
      'Entregar com seu champion um memorando de 1 página conectando KPIs validados à prioridade de 90 dias do COO.',
      'Lembrar Compras de que a proposta vence sexta-feira apesar do novo COO.',
      'Cortar o preço em 20% para parecer economia rápida ao novo executivo.',
      'Aguardar passivamente 30 dias até o fim da auditoria interna.',
    ],
    impact: {
      trust: 'Respeita o mandato do novo líder enquanto fortalece seu champion.',
      margin: 'Defende termos negociados com base em valor estratégico.',
      progression: 'Transforma pausa genérica de 30 dias em validação prioritária.',
      summary: 'Novos executivos cortam projetos herdados sem contexto e aprovam os ligados às metas de 90 dias.',
    },
  },
  s24: {
    title: 'Rampa Enterprise com Proteção de Preço',
    account: 'Marca Global de Consumo · $420k Potencial · 3 Anos',
    situation:
      'O comprador pede preço de grande volume desde o primeiro dia, embora vá implantar apenas 25% dos usuários no Ano 1 e 100% no Ano 2.',
    cuePrompt: 'Qual estrutura equilibra adoção gradual e margem plurianual?',
    hint: 'Vincule descontos de volume a marcos contratuais de crescimento em vez de dar tarifa do Ano 3 no Ano 1.',
    options: [
      'Conceder tarifa de 100% no Ano 1 sem compromisso de expansão.',
      'Recusar implantação gradual e exigir cobrança de 100% desde o dia um.',
      'Aceitar Ano 1 pequeno com promessa verbal informal de expandir depois.',
      'Estruturar cronograma contratual de 3 anos com marcos garantidos e tarifas por faixa travadas.',
    ],
    impact: {
      trust: 'Alinha cobrança justa ao ritmo real de implantação.',
      margin: 'Garante crescimento contratual de ARR em troca da tabela de volume.',
      progression: 'Elimina atrito de compra ociosa no início garantindo compromisso executivo.',
      summary: 'Rampas contratuais trocam visibilidade firme de volume por proteção tarifária ao longo do contrato.',
    },
  },
};
