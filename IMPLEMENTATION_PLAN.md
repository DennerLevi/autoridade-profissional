# Plano de Implementação — SITE-011 Autoridade Profissional

## Controle do plano

- Tipo: projeto novo, preset white-label estático.
- Complexidade: simples.
- Estado geral: planejamento pronto para execução.
- Base reutilizável: autoridade do SITE-001, simplificada para profissionais.
- Resultado: site/landing estático publicável na Vercel, sem backend.

## Objetivo e uso comercial

Criar uma presença digital sóbria para profissionais e escritórios que vendem confiança, especialização e clareza. A página deve apresentar atuação, equipe, credenciais e conteúdo educativo sem promessas indevidas ou exposição de informações confidenciais.

Clientes ideais:

- escritórios de contabilidade, consultorias e assessorias empresariais;
- advocacia e profissionais regulamentados, desde que o conteúdo siga regras aplicáveis;
- consultores especialistas, peritos, engenheiros e escritórios técnicos.

Sinais em anúncios:

- “site profissional”, “transmitir autoridade”, “escritório premium”;
- pedido de áreas de atuação, equipe, credenciais, artigos e contato;
- público toma decisão de confiança e não por compra imediata;
- conteúdo já existe e precisa ser organizado com linguagem institucional.

Se houver portal de documentos, login, gestão de casos/clientes, pagamentos ou área restrita, oferecer uma aplicação separada.

## Resultado de demonstração

Um escritório de consultoria empresarial fictício, marcado como demonstração, sem registro profissional, prêmios, clientes, resultados ou depoimentos inventados. A jornada esclarece atuação, método e formas de contato. Artigos demo são educativos e rotulados, sem parecer aconselhamento individual.

## Funcionamento atual e esperado

Fluxo atual:

- SITE-001 atende empresas B2B maiores, mas não possui preset enxuto para autoridade pessoal/escritório;
- não existe uma landing com limites éticos e formulário de contato mínimo como requisitos centrais.

Fluxo desejado:

1. visitante identifica profissional/escritório, atuação e região;
2. conhece áreas, método, equipe e credenciais verificadas;
3. lê conteúdos educativos e provas autorizadas;
4. entende limites e próximo passo;
5. envia contato externo sem relatar informação confidencial/sensível;
6. atendimento e eventual contratação continuam fora do site.

## Limites éticos e de conteúdo

- Verificar regras de publicidade, uso de títulos, registros e depoimentos do segmento antes da produção.
- Não prometer resultado, causa ganha, economia garantida, aprovação ou qualquer desfecho específico.
- Não publicar nome, logo, caso, documento ou resultado de cliente sem autorização explícita.
- Conteúdo educativo não substitui análise profissional; usar aviso quando apropriado.
- Formulário não deve solicitar detalhes confidenciais, documentos, dados de saúde ou estratégia de caso.
- Contato enviado não cria automaticamente relação contratual ou profissional; comunicar o próximo passo real.

## Decisões técnicas

- Astro + TypeScript + Tailwind, saída estática e Vercel.
- Home one-page; artigos estáticos opcionais, sem CMS no MVP.
- Conteúdo, áreas, equipe, credenciais, artigos e contatos centralizados.
- Formulário por serviço externo aprovado e WhatsApp opcional; sem Supabase ou portal.
- Dados estruturados e alegações somente com fatos verificados.

## Seções e ordem exata

1. cabeçalho sóbrio com marca, navegação e contato;
2. hero com atuação, público, localidade e CTA de conversa;
3. áreas de atuação/serviços;
4. abordagem e processo de trabalho;
5. profissional ou equipe;
6. credenciais, registros e associações verificadas;
7. casos/experiências anonimizados e autorizados ou bloco omitido;
8. artigos e conteúdos educativos;
9. depoimentos autorizados, se permitidos, ou prova institucional alternativa;
10. FAQ e limites do atendimento;
11. contato mínimo, endereço/modalidade e horários;
12. CTA final;
13. rodapé com políticas, avisos e dados obrigatórios.

Rotas opcionais: home, artigos estáticos, artigo por slug, privacidade, 404, sitemap e robots.

## Direção visual distinta

- Layout: editorial clássico, colunas equilibradas, linhas finas e blocos de leitura curta.
- Paleta demo: marinho #132238, marfim #FAF7F0, dourado fosco #A98A55, cinza #68717D.
- Tipografia: Libre Baskerville para títulos e Source Sans 3 para corpo/interface.
- Imagens: retratos profissionais e ambiente real; nenhuma imagem clichê que sugira porte/equipe inexistentes.
- Componentes marcantes: monograma, cartão de credencial, índice de áreas, citação editorial e lista de artigos.
- Movimento: quase inexistente; foco em estabilidade, leitura e confiança.

## Materiais necessários do cliente

- marca, nome completo, atuação, público, região e contatos;
- biografias, fotos, cargos, formação, registros e comprovação;
- áreas, método, perguntas frequentes e limites do serviço;
- artigos e revisão/autorização para publicação;
- casos anonimizados, clientes, prêmios e depoimentos somente quando autorizados e permitidos;
- avisos, política de privacidade e regras do conselho/segmento aplicáveis;
- endereço/modalidade, formulário externo, domínio e analytics opcional.

## Escopo

Incluído:

- home, artigos estáticos opcionais e páginas técnicas mínimas;
- configuração white-label, formulário externo, SEO e modo demo/produção;
- preview, aprovação humana, Vercel e handoff.

Fora do escopo:

- portal, área do cliente, upload, consulta de caso, agenda própria e pagamento;
- CMS, produção jurídica/técnica de conteúdo ou parecer de conformidade;
- captação de dados sensíveis e integração com software profissional.

## Configuração white-label

Centralizar:

- modo, canonical, marca, tema, logo, favicon e contatos;
- atuação, áreas, método, equipe, credenciais e registros;
- cases autorizados, artigos, prova, FAQ e avisos;
- formulário externo, WhatsApp opcional, endereço, analytics e consentimento.

Cada credencial deve registrar entidade, título, número público quando apropriado e texto aprovado. Cases/provas têm flags de autorização. Campos sem comprovação ficam ocultos. Artigos possuem autor, data, resumo, slug e aviso aplicável.

## SEO, privacidade, acessibilidade e desempenho

- Metadata única, canonical, Open Graph, sitemap e robots; artigo com título/data/autor reais.
- Structured data Person/Organization/ProfessionalService apenas quando coerente; não criar ratings.
- Formulário mínimo com aviso para não enviar informação confidencial/sensível e link de privacidade.
- HTML semântico, contraste AA, skip link, foco, headings, labels e mensagens acessíveis.
- Artigos legíveis, largura de linha confortável e navegação por teclado.
- Retratos responsivos, dimensões definidas e pouco JavaScript.
- Referência: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- Analytics opcional nunca registra texto de mensagens ou dados identificáveis.

## Etapas executáveis

### ETAPA-001 — Definir posicionamento e matriz ética da demo

Estado: [>] Liberada

Objetivo:
- Modelar conteúdo, credenciais, provas, avisos e campos white-label com regras de autorização.

Situação atual:
- Existe somente a referência institucional do SITE-001.

Situação esperada:
- Demo completa sem profissão regulamentada, registros, clientes ou resultados falsos.

Áreas envolvidas:
- Áreas, equipe, credenciais, cases, artigos, prova, formulário e SEO.

Comportamentos e critérios de aceite:
- Cada alegação possui fonte/autorização ou regra de ocultação.
- Formulário mínimo e aviso de confidencialidade estão definidos.
- Demo usa noindex e identificação clara.

Dependências:
- Nenhuma.

Restrições:
- Não interpretar o template como validação das regras de qualquer conselho.

Fora do escopo:
- Produzir aconselhamento profissional.

Validação mínima:
- Revisar conteúdo contra os seis limites éticos deste plano.

### ETAPA-002 — Montar base estática, conteúdo e tema

Estado: [ ] Planejada

Objetivo:
- Criar Astro, configuração tipada, tokens e rotas estáticas.

Situação atual:
- Conteúdo existe somente no plano.

Situação esperada:
- Home e artigos opcionais compilam em dist sem backend.

Áreas envolvidas:
- Layout, páginas, configuração, conteúdo, estilos, assets e componentes base.

Comportamentos e critérios de aceite:
- Nova instância muda por configuração/conteúdo.
- Blocos não autorizados somem sem lacunas.
- Demo permanece não indexável.

Dependências:
- ETAPA-001.

Restrições:
- Sem CMS, Supabase ou adapter de servidor.

Fora do escopo:
- Formulário definitivo.

Validação mínima:
- Verificar tipos, build e preview com artigos/cases habilitados e ocultos.

### ETAPA-003 — Implementar jornada de autoridade

Estado: [ ] Planejada

Objetivo:
- Construir as 13 seções e páginas estáticas de conteúdo.

Situação atual:
- Há base e modelos, sem composição final.

Situação esperada:
- Visitante entende atuação, confiança, limites e próximo passo.

Áreas envolvidas:
- Hero, áreas, método, equipe, credenciais, cases, artigos, prova, FAQ, contato e CTAs.

Comportamentos e critérios de aceite:
- Credenciais e artigos têm contexto e fonte adequados.
- Conteúdo longo mantém leitura confortável e navegação correta.
- Ausência de cases/depoimentos não gera prova fictícia.

Dependências:
- ETAPA-002.

Restrições:
- Evitar urgência artificial e linguagem de garantia.

Fora do escopo:
- Blog administrável.

Validação mínima:
- Testar 360 px, tablet, desktop, teclado e redimensionamento de texto.

### ETAPA-004 — Integrar contato mínimo, SEO e tracking opcional

Estado: [ ] Planejada

Objetivo:
- Conectar formulário externo, metadata, privacidade e mensuração.

Situação atual:
- Jornada visual existe sem captação validada.

Situação esperada:
- Contato funcional sem solicitação de informação sensível e com alternativa clara.

Áreas envolvidas:
- Formulário, URLs, página de obrigado, SEO, schema, sitemap, robots, analytics e avisos.

Comportamentos e critérios de aceite:
- Formulário solicita somente nome, canal de retorno e assunto geral necessário.
- Aviso orienta não enviar detalhes confidenciais/documentos.
- Nenhum segredo ou conteúdo pessoal entra no analytics.

Dependências:
- ETAPA-003.

Restrições:
- Não afirmar relação profissional criada pelo envio.

Fora do escopo:
- Triagem de caso, documentos ou automação.

Validação mínima:
- Testar envio autorizado, fallback, metadata e leitura dos avisos.

### ETAPA-005 — Personalizar, revisar regras e aprovar preview

Estado: [ ] Planejada

Objetivo:
- Aplicar conteúdo real e obter aprovação do responsável e revisão aplicável.

Situação atual:
- Template está em modo demo.

Situação esperada:
- Preview real, autorizado e compatível com regras informadas pelo cliente.

Áreas envolvidas:
- Identidade, credenciais, áreas, artigos, provas, avisos, formulário, SEO e domínio.

Comportamentos e critérios de aceite:
- Cliente comprova e aprova títulos, registros, equipe, casos e depoimentos.
- Responsável confirma regras de publicidade e avisos do segmento.
- Nenhum conteúdo demo ou dado sensível permanece.

Dependências:
- ETAPA-004 e materiais/revisão do cliente.

Restrições:
- Implementador não substitui revisão jurídica/de conselho.

Fora do escopo:
- Aprovação regulatória pelo fornecedor do site.

Validação mínima:
- Aceite humano documentado e correções reapresentadas.

### ETAPA-006 — Publicar na Vercel e realizar handoff

Estado: [ ] Planejada

Objetivo:
- Publicar a versão aprovada e documentar atualização responsável.

Situação atual:
- Preview aprovado sem produção.

Situação esperada:
- Domínio ativo e processo de revisão antes de novos conteúdos definido.

Áreas envolvidas:
- Repositório, Vercel, domínio, analytics e documentação.

Comportamentos e critérios de aceite:
- npm run build gera dist; HTTPS, canonical, sitemap, robots, artigos e contato funcionam.
- Handoff registra propriedade de contas e fluxo de aprovação para credenciais/cases/artigos.
- Noindex é removido somente da instância real aprovada.

Dependências:
- ETAPA-005 e autorização explícita.

Restrições:
- Deploy/DNS somente por pessoa autorizada.

Fora do escopo:
- Revisão contínua ou produção de artigos.

Validação mínima:
- Smoke test de produção e registro da entrega.

## Checklist de personalização e handoff

- [ ] Confirmar marca, atuação, público, região, áreas e método.
- [ ] Comprovar/aprovar equipe, credenciais, registros e associações.
- [ ] Publicar cases, clientes, prêmios e depoimentos apenas com autorização e permissão.
- [ ] Revisar artigos, avisos, formulário mínimo e privacidade.
- [ ] Configurar contato, domínio e analytics opcional.
- [ ] Revisar SEO, acessibilidade, responsividade e performance.
- [ ] Gerar preview, obter aprovação responsável e só então publicar na Vercel.
- [ ] Entregar fluxo de revisão antes de futuras alterações.

## Referências oficiais

- [Astro — documentação](https://docs.astro.build/)
- [Astro — deploy estático](https://docs.astro.build/en/guides/deploy/)
- [Vercel — Astro](https://vercel.com/docs/frameworks/frontend/astro)
- [Web Vitals](https://web.dev/articles/vitals/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)

