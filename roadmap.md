# Navegação anual segura
- [x] Abrir o ano corrente automaticamente e permitir consulta individual de anos em Lançamentos, Dashboard, Resumo e fechamento mensal.
- [x] Calcular o saldo inicial anual sem modificar o saldo-base histórico, contas, lançamentos ou fotos.
- [x] Validar 96 testes, virada em Brasília, histórico, lançamentos atrasados, consultas independentes e prévia autenticada desktop/mobile; sem publicação. Caixa inalterado pela troca de ano; saída real simultânea Flor da terra R$ 2.000 identificada, checksum dos lançamentos anteriores e fotos preservados.

# Simplificação mensal e Operação/OS
- [x] Simplificar Conciliação com conferência mensal por conta, diferenças e histórico, preservando as operações financeiras existentes; sem publicar.
- [x] Reduzir Operação/OS a quatro indicadores, recolher detalhes e separar OS zero das médias financeiras; sem publicar.
- [x] Validar 13 testes e navegação autenticada desktop/mobile, histórico, saldo inválido, confirmação de ajuste cancelada; nenhuma operação financeira gravada.
- [x] Explicar classificação dos 56 itens em meses fechados: trocar de tela não libera; sugerir classificação histórica separada ou reabertura Admin auditada, nunca ajuste financeiro artificial; Pendências e outros painéis preservados.

# Custo de início de mês e diagnóstico de uso
- [x] Implementar painel com padrão 6 meses, cinco grupos, total operacional e impostos/parcelas separados; sem publicar.
- [x] Validar 33 testes e fluxo autenticado 3/6/12 meses, detalhes de materiais/impostos e desktop/mobile com dados reais; nenhuma gravação financeira.
- [x] Investigar Conciliação e Pendências: última conciliação 06/10, 155 pendências, sem evidência de importação pelo recurso atual; propor simplificação sem modificá-las.
- [x] Avaliar redundância dos painéis e analytics de páginas; nenhum rastreamento individual de leitura de cards, sem removê-los.

# Correção de segurança das dependências
- [x] Corrigir jsPDF/DOMPurify e revisar todos os avisos de dependências; DOMPurify 3.4.17, ws 8.22.0, lodash 4.18.1, Router 7.18.4 e Zod 4.6.7; atualizações compatíveis adicionais, sem publicar.
- [x] Validar 69 testes existentes, download real de PDF e navegação autenticada em Relatórios, Patrimonial, Cheques e Dashboard no preview, sem gravações financeiras; preview compilado sem erros.
- [x] Reexecutar o scan: zero vulnerabilidades conhecidas nas 51 dependências de produção; auditoria completa ainda identifica 10 cadeias nas ferramentas de desenvolvimento (2 críticas), que exigem revisão de compatibilidade de Vite/Vitest/Drizzle; relatório mensal remoto mantém import separado de jsPDF 2.5.2, não modificado nem publicado.

# Correções de origem e atualização de cheques
- [x] Recolocar lápis para Admin no legado, com janela simples sem motivo/confirmação extra; 28 testes aprovados, edição real de R$ 1,23 revertida e conferida após recarregar; legado R$ 145.500,00, caixa e 6.789 lançamentos intactos, sem publicar.
- [x] Implementar Editar saldo legado para Admin, com motivo, confirmação e auditoria.
- [x] Testar edição real R$ 145.500,00 → R$ 145.498,77 → R$ 145.500,00, bloqueios de todos os perfis não Admin e validações; 30 testes aprovados, caixa e 6.782 transações intactos, sem publicar.
- [x] Excluir cheque de teste 13456, mantendo legado R$ 145.500,00 e caixa intacto; exclusão auditada.
- [x] Exigir origem explícita sem opção pré-marcada no cadastro; validado na tela e em teste.
- [x] Corrigir atualização ao retornar aos Recebíveis e testar persistência (R$ 1,23 → 2,34 → 3,45); testes limpos, 23 testes aprovados, 6.770 lançamentos intactos e sem publicação.

# Edição e exclusão segura de cheques
- [x] Implementar ações atômicas para Admin em cheques Em carteira sem movimentação anterior.
- [x] Remover cheque 123456 de R$ 30,26 restaurando o legado e registrando Atividades.
- [x] Testar edição, exclusão, bloqueios e fluxo na tela; limpar testes e conferir caixa sem publicar.

# Renomeação de categoria
- [x] Atualizar nome nos seletores e título do card sem alterar cálculo.
- [x] Renomear registros e conferir totais mensais e Caixa Atual.
- [x] Atualizar integração OPS e automações em execução.

# Correções aprovadas de 07/10
- [x] Excluir somente GMS de 07/10 e registrar motivo em Atividades.
- [x] Preservar os dois Help, cadastrar regra e suprimir apenas alerta por semelhança.
- [x] Absorver Luciano Klein no ajuste e verificar caixa, receita e conciliação.

# Notas fiscais de serviço
- [x] Criar estrutura fiscal separada e vínculos sem movimentar o caixa.
- [x] Implementar abas, cadastro completo, anexos, resumos e margens distintas.
- [x] Validar exemplo de R$ 5.000/ISS retido R$ 150/líquido R$ 4.850 e fluxo autenticado sem publicar.

# Controle individual de cheques
- [x] Criar ciclo auditado, vínculos de caixa e migração gradual do saldo legado.
- [x] Implementar aba Cheques, foto privada, histórico e ações com confirmação.
- [x] Corrigir baixas/desfazer recebimento com vínculo e reversão segura.
- [x] Testar regras financeiras e fluxo autenticado, remover dados temporários e não publicar.

# Acesso aos cheques e lançamento rápido
- [x] Abrir controle pelo valor em Recebíveis e retirar aba separada.
- [x] Confirmar lançamento rápido com vínculo existente ou entrada única, mantendo devolução segura.
- [x] Testar fluxo autenticado, conferir caixa antes/depois e limpar testes sem publicar.

# Redução aprovada das categorias de saída
- [x] Aplicar 18 opções, preservar categorias históricas e atualizar origens automáticas/regras.
- [x] Consolidar 2.354 lançamentos de meses abertos e 17 regras; meses fechados agrupados na leitura, sem desbloquear nem remover histórico.
- [x] Conferir Pessoal nas duas telas (setembro R$ 256.252,19), 50 testes e integridade dos 6.659 lançamentos iniciais; nenhum movimento de teste ou publicação.

# Aviso de origem no cadastro de cheques
- [x] Dar ao aviso "Cheque novo" o mesmo destaque laranja do aviso de individualização; conferido no preview com R$ 30.000,00.
- [x] Publicar o formulário no site publicado; deploy agendado e a URL respondeu 200.
# Retirada da tela Pendências
- [x] Remover Pendências do menu e redirecionar /pendencias para a home, sem tocar em lançamentos, saldos ou categorias; 155 itens (R$ 2.426.890,77) confirmados intactos, build OK, testado no navegador; sem publicar.
