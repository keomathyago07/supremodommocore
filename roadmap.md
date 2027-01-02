# Pendências que dependem de dados ou autorização
- Segurança selecionada: recuperação por e-mail aguarda autorização para substituir o auto-reparo por PIN; não alterar outros alertas.
- Notificações no celular com app fechado: conexão de push ainda não concluída; cada aparelho também precisa autorizar. Avisos internos continuam disponíveis.
- Apostas antigas com concurso/data incompatíveis: precisam dos bilhetes corretos; não atribuir prêmios a outro sorteio.
- Custo total faturado da Lovable Cloud: não disponível ao app; painel distingue execução medida de estimativa de chamadas.
- Confirmar a recuperação no aparelho físico do usuário após publicar: entrada, menu, Núcleo e apostas foram validados em navegador com tela móvel; o ícone instalado mantém sua versão até receber a atualização.

# Concluído e validado
- Segurança selecionada: três problemas corrigidos (conferência por concurso/data, administrador obrigatório, cadastro público bloqueado); 99 testes passaram. Recuperação por PIN permanece pendente de autorização.
- Conferência usa CAIXA e, se necessário, o espelho autorizado loteriascaixa-api; exige concurso/data compatíveis e rateio publicado, sem estimar valores.
- Quina #7198, Lotofácil #3866, Timemania #2487 e Dia de Sorte #1384 conferidos; nova execução não duplicou registros. Dia de Sorte: mês premiado, R$ 2,50 bruto / R$ 1,75 líquido.
- Sessão privada validada no servidor; cadastro público e contas anônimas desativados. Entrada, menu e Núcleo exercitados na conta administrativa com tela móvel e desktop.
- Páginas e motores carregados após a entrada privada; limpeza de workers antigos mantém manifest/ícone, mas retira cache offline antigo nesta recuperação.
- Falhas de renderização mostram aviso e opção de tentar novamente em vez de tela vazia.
- Horário 19:30 ativo; banco registra sete envios em 30/12 e execução em 01/01 sem sorteio elegível. Tarefas de envio/coleta/conferência permanecem autenticadas.
- Painéis de custos, desempenho e fontes oficiais integrados; um jogo diário persistido por modalidade com sincronização privada entre aparelhos.
- 86 testes passaram e checagem automática sem erros após as últimas alterações.
