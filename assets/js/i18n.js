/* =============================================================================
   Textos da interface nos dois idiomas.

   Só o que está escrito no index.html e o que o app.js gera. O conteúdo dos
   cases mora no cases.js, ali mesmo onde o texto em português está, como
   { pt: "...", en: "..." } — assim a estrutura continua única e não há dois
   arquivos para sair de sincronia.

   Faltando a chave ou o `en`, o app cai no português em vez de quebrar.

   Script clássico (não módulo), como os outros: o portfólio precisa abrir
   direto do sistema de arquivos.
   ========================================================================== */

(function (global) {
  "use strict";

  const UI = {
    /* --- Cabeçalho, menu e rodapé ------------------------------------- */
    // "Projetos" leva ao bloco inteiro; os subitens do menu mobile usam os
    // próprios títulos das seções (cases.titulo, wip.titulo, outros.titulo),
    // para o menu e a página nunca dizerem nomes diferentes.
    "nav.projetos":     { pt: "Projetos", en: "Projects" },
    "nav.sobre":        { pt: "Sobre",   en: "About" },
    "nav.contato":      { pt: "Contato", en: "Contact" },

    "tema.grupo":       { pt: "Tema da interface", en: "Interface theme" },
    "tema.claro":       { pt: "Tema claro",  en: "Light theme" },
    "tema.escuro":      { pt: "Tema escuro", en: "Dark theme" },

    "menu.abrir":       { pt: "Abrir menu",  en: "Open menu" },
    "menu.fechar":      { pt: "Fechar menu", en: "Close menu" },
    "menu.titulo":      { pt: "Menu",        en: "Menu" },
    "menu.navegacao":   { pt: "Navegação",   en: "Navigation" },
    "menu.tema":        { pt: "Tema",        en: "Theme" },
    "menu.idioma":      { pt: "Idioma",      en: "Language" },

    "idioma.rotulo":    { pt: "PT", en: "EN" },
    "idioma.aria":      { pt: "Idioma: Português (Brasil). Mudar para inglês",
                          en: "Language: English. Switch to Portuguese" },

    "pular":            { pt: "Pular para o conteúdo", en: "Skip to content" },
    "aoTopo":           { pt: "Voltar ao topo",        en: "Back to top" },

    /* --- Hero ---------------------------------------------------------- */
    "hero.tag.1":       { pt: "Product Designer,",         en: "Product Designer," },
    "hero.tag.2":       { pt: "Moldando Experiências de",  en: "Shaping Learning and" },
    "hero.tag.3":       { pt: "Aprendizagem e Negócios",   en: "Business Experiences" },
    "hero.role":        { pt: "Role para ver os projetos", en: "Scroll to see the projects" },

    /* --- Faixa de números ---------------------------------------------- */
    "stats.aria":       { pt: "Números da carreira", en: "Career in numbers" },
    "stats.1.rotulo":   { pt: "Anos de Mercado",     en: "Years in the Field" },
    "stats.1.nota":     { pt: "Design de produto e experiência",
                          en: "Product and experience design" },
    // T&D (Treinamento e Desenvolvimento) é L&D (Learning & Development) —
    // traduzir a sigla ao pé da letra não diria nada a um recrutador.
    "stats.2.rotulo":   { pt: "Anos em EdTechs",     en: "Years in EdTech" },
    "stats.2.nota":     { pt: "Educação, T&D e produtos B2B",
                          en: "Education, L&D and B2B products" },
    "stats.3.rotulo":   { pt: "Sessões de Uso por Mês", en: "Sessions per Month" },
    "stats.3.nota":     { pt: "Rede nacional da Votorantim",
                          en: "Votorantim's nationwide network" },

    /* --- Faixa de tecnologia ------------------------------------------- */
    "tech.rotulo":      { pt: "Tecnologia",          en: "Technology" },
    "tech.1":           { pt: "IA generativa",       en: "Generative AI" },
    "tech.2":           { pt: "3D",                  en: "3D" },
    "tech.3":           { pt: "Prototipagem com IA", en: "AI prototyping" },

    /* --- Cases na home -------------------------------------------------- */
    // "Selected Work" é a convenção de portfólio em inglês; "Featured Cases"
    // soa a tradução literal.
    "cases.titulo":     { pt: "Cases de Destaque", en: "Selected Work" },
    "cases.verCase":    { pt: "Ver case",          en: "View case" },
    "cases.abrir":      { pt: "Abrir o case",      en: "Open case" },

    // Conector da última vírgula numa lista: "a, b e c" / "a, b and c".
    "lista.conector":   { pt: "e", en: "and" },
    "papel.liderei":     { pt: "Liderei",      en: "Led" },
    "papel.contribui":   { pt: "Contribuí",    en: "Contributed" },
    "papel.acompanhei":  { pt: "Acompanhei",   en: "Followed" },
    // Contador "04 de 07" no bloco de envolvimento.
    "envolv.de":        { pt: "de", en: "of" },

    /* --- Interface do case ---------------------------------------------- */
    "case.voltar":      { pt: "Voltar para cases",  en: "Back to work" },
    "case.rotulo":      { pt: "Case",               en: "Case" },
    "case.secoes":      { pt: "Seções do case",     en: "Case sections" },
    "case.secoesFab":   { pt: "Seções",             en: "Sections" },
    "pager.anterior":   { pt: "Case anterior",      en: "Previous case" },
    "pager.proximo":    { pt: "Próximo case",       en: "Next case" },
    "pager.titulo":     { pt: "Continue explorando", en: "Keep exploring" },

    /* --- Projeto em desenvolvimento ------------------------------------ */
    // A seção já se chamou "Em Andamento" e "Em Desenvolvimento" (dez/2026).
    "wip.titulo":       { pt: "Projeto em Andamento", en: "Project in Progress" },
    // Nome do projeto no card, com a tipografia da identidade do Percurso.
    "wip.nome":         { pt: "Projeto Percurso",     en: "Percurso Project" },
    "wip.contexto":     { pt: "Produto digital para uma parapsicóloga clínica",
                          en: "Digital product for a clinical parapsychologist" },
    "wip.texto": {
      pt: "O primeiro site da profissional, para que quem a procura entenda como é o atendimento e consiga marcar uma sessão. Estou construindo em parceria com ela, e o protótipo está em teste com potenciais clientes.",
      en: "Her first website, so people looking for her can understand how sessions work and book one. I'm building it in partnership with her, and the prototype is now being tested with potential clients."
    },
    "wip.data":         { pt: "Atualizado em dez/2026", en: "Updated Dec 2026" },
    // Nomes, textos e destaques das etapas moram em PERCURSO, no cases.js.
    "wip.linha":        { pt: "Etapas do projeto",      en: "Project stages" },
    "wip.hoje":         { pt: "Hoje",                   en: "Today" },
    // Lido junto com o nome da etapa atual: "Validação, etapa atual".
    "wip.atualSr":      { pt: "etapa atual",            en: "current step" },
    "wip.dica":         { pt: "Selecione uma etapa para ver os detalhes.",
                          en: "Select a step to see the details." },
    // Status no painel, derivado do estado da etapa.
    "wip.status.feito": { pt: "Concluída",              en: "Completed" },
    "wip.status.atual": { pt: "Em andamento",           en: "In progress" },
    "wip.status.futuro":{ pt: "Próxima etapa",          en: "Next step" },

    /* --- Mais Projetos (já se chamou "Outros Projetos" e "Behance") ----- */
    // O conteúdo dos cards mora em OUTROS_PROJETOS, no cases.js.
    "outros.titulo":    { pt: "Mais Projetos", en: "More Projects" },
    "outros.ver":       { pt: "Ver no Behance", en: "View on Behance" },
    // Rótulo do card inteiro: "Abrir" + título + este fecho.
    "outros.abrir":     { pt: "Abrir", en: "Open" },
    "outros.abrirNota": { pt: "no Behance (abre em nova aba)",
                          en: "on Behance (opens in a new tab)" },
    // Chamada para o perfil, no fim da seção.
    "outros.perfil.titulo": { pt: "Perfil completo no Behance", en: "Full profile on Behance" },
    "outros.perfil.ver":    { pt: "Ver perfil", en: "View profile" },
    "outros.perfil.aria":   { pt: "Ver o perfil no Behance (abre em nova aba)",
                              en: "View the Behance profile (opens in a new tab)" },

    /* --- Sobre ---------------------------------------------------------- */
    "sobre.titulo":     { pt: "Sobre", en: "About" },
    "sobre.retratoAlt": { pt: "Retrato de Ludgero Ricardo Abilino",
                          en: "Portrait of Ludgero Ricardo Abilino" },
    "sobre.disponivel": { pt: "Disponível para<br>contratação",
                          en: "Available for<br>hire" },
    "sobre.cv":         { pt: "Ver currículo", en: "View CV" },
    "sobre.cvNota":     { pt: "(PDF, abre em nova aba)", en: "(PDF, opens in a new tab)" },

    // O texto do Sobre em dois parágrafos: o segundo começa na trajetória
    // em direção de arte. Inteiro, eram cerca de 130 palavras de uma vez.
    "sobre.bio": {
      pt: "Sou Product Designer com <strong>15 anos de experiência</strong> em design e uma trajetória construída, nos últimos 10 anos, entre <strong>produtos digitais, EdTech e soluções de T&amp;D</strong>. Combino UX/UI, gamificação, prototipagem e Design Systems para transformar problemas (desde regras de negócio até experiências de aprendizagem) em produtos claros, intuitivos e relevantes para quem os utiliza.",
      en: "I'm a Product Designer with <strong>15 years of experience</strong> in design, the last 10 of them spent across <strong>digital products, EdTech and L&amp;D solutions</strong>. I combine UX/UI, gamification, prototyping and Design Systems to turn problems (from business rules to learning experiences) into products that are clear, intuitive and relevant to the people who use them."
    },
    "sobre.bio2": {
      pt: "Venho de uma fase sólida em direção de arte, motion design e audiovisual, o que influencia diretamente a forma como penso produto: com atenção à experiência como um todo, à coerência dos sistemas e à qualidade de execução. Mais recentemente, tenho me aproximado de um perfil de <strong>design engineer</strong>, unindo Figma, prototipagem assistida por IA e integrações via MCP para reduzir a distância entre design e desenvolvimento.",
      en: "I come from a solid background in art direction, motion design and film, and that shapes the way I think about product: attentive to the experience as a whole, to the coherence of systems and to the quality of execution. More recently, I have been moving toward a <strong>design engineer</strong> profile, combining Figma, AI-assisted prototyping and MCP integrations to close the gap between design and development."
    },

    "sobre.trabalho.titulo": { pt: "Como Eu Trabalho", en: "How I Work" },
    "sobre.trabalho.texto": {
      pt: "Não acredito em processos de design rígidos. Acredito em entender o contexto, o problema e o momento do produto para definir o caminho mais adequado. Às vezes, isso significa simplificar o processo para validar uma hipótese ou colocar um MVP no mercado com mais velocidade. Em outros momentos, significa aprofundar a descoberta, conversar com usuários e testar soluções antes de avançar. Gosto de trabalhar próximo ao produto e à engenharia, porque acredito que as melhores soluções surgem do equilíbrio entre as necessidades das pessoas, os objetivos do negócio e as possibilidades da tecnologia.",
      en: "I don't believe in rigid design processes. I believe in understanding the context, the problem and the product's moment in order to choose the right path. Sometimes that means simplifying the process to validate a hypothesis or get an MVP to market faster. At other times it means going deeper into discovery, talking to users and testing solutions before moving ahead. I like working close to product and engineering, because I believe the best solutions come from the balance between what people need, what the business is after and what technology makes possible."
    },

    "sobre.busco.titulo": { pt: "O Que Busco", en: "What I'm Looking For" },
    "sobre.busco.texto": {
      pt: "Procuro times multidisciplinares em que eu possa somar minha experiência, seja em equipes já estruturadas ou em times que ainda estão se formando. Acredito que o design contribui mais quando participa das decisões de produto, e isso acontece com mais naturalidade em ambientes com espaço para colaboração, aprendizado e conversas honestas. Quero seguir evoluindo ao lado de boas pessoas, construindo produtos digitais que resolvam problemas reais e gerem impacto consistente para o negócio.",
      en: "I'm looking for multidisciplinary teams where I can add my experience, whether in already established teams or in teams that are still taking shape. I believe design contributes most when it takes part in product decisions, and that happens more naturally in environments with room for collaboration, learning and honest conversations. I want to keep growing alongside good people, building digital products that solve real problems and deliver consistent impact for the business."
    },
    "sobre.whatsNota":  { pt: "(abre em nova aba)",    en: "(opens in a new tab)" },
    // Mensagem pré-preenchida do WhatsApp (seção de Contato), já codificada para URL.
    // pt: "Olá, Ludgero! Vi seu portfólio e gostaria de conversar."
    // en: "Hi Ludgero! I saw your portfolio and would like to talk."
    "sobre.whatsLink": {
      pt: "https://wa.me/5541996556391?text=Ol%C3%A1%2C%20Ludgero!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.",
      en: "https://wa.me/5541996556391?text=Hi%20Ludgero!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk."
    },

    /* --- Experiência ---------------------------------------------------- */
    "exp.titulo":       { pt: "Experiências Mais Relevantes", en: "Relevant Experience" },
    // "Pleno" não tem equivalente direto: no mercado de língua inglesa o
    // degrau do meio é "Mid-Level" (ou nada). Mantido explícito para a
    // progressão júnior → pleno → sênior continuar legível.
    "exp.1.cargo":      { pt: "Product Designer Sênior",  en: "Senior Product Designer" },
    "exp.2.cargo":      { pt: "Product Designer Pleno",   en: "Mid-Level Product Designer" },
    "exp.3.cargo":      { pt: "UX/UI Designer",           en: "UX/UI Designer" },
    "exp.4.cargo":      { pt: "Designer Digital Pleno",   en: "Mid-Level Digital Designer" },
    "exp.5.cargo":      { pt: "Designer Digital Júnior",  en: "Junior Digital Designer" },
    // Os cargos da Benkyou ficam sob a empresa, então a linha de apoio de cada
    // um diz só o regime — empresa e segmento já estão no item principal.
    "exp.remoto":       { pt: "Remoto",     en: "Remote" },
    "exp.presencial":   { pt: "Presencial", en: "On-site" },
    "exp.benkyou.meta": { pt: "EdTech · B2B · 10 anos, 5 cargos",
                          en: "EdTech · B2B · 10 years, 5 roles" },
    "exp.benkyou.data": { pt: "Abr 2016 – Mar 2026", en: "Apr 2016 – Mar 2026" },

    "exp.paz.cargo":    { pt: "Designer Gráfico", en: "Graphic Designer" },
    "exp.paz.meta":     { pt: "Paz Comunicação Visual · Presencial",
                          en: "Paz Comunicação Visual · On-site" },
    "exp.paz.data":     { pt: "Out 2014 – Ago 2015", en: "Oct 2014 – Aug 2015" },

    // No currículo está "Designer Sócio Proprietário"; aqui com o "e" e o
    // hífen de sócio-proprietário, que é a forma correta do composto.
    "exp.3est.cargo":   { pt: "Designer e Sócio-Proprietário", en: "Designer and Co-Owner" },
    "exp.3est.meta":    { pt: "3est Branding Digital · Presencial",
                          en: "3est Branding Digital · On-site" },
    "exp.3est.data":    { pt: "Jan 2013 – Set 2014", en: "Jan 2013 – Sep 2014" },

    "exp.1.data":       { pt: "Jan 2024 – Mar 2026", en: "Jan 2024 – Mar 2026" },
    "exp.2.data":       { pt: "Abr 2021 – Jan 2024", en: "Apr 2021 – Jan 2024" },
    "exp.3.data":       { pt: "Mar 2020 – Abr 2021", en: "Mar 2020 – Apr 2021" },
    "exp.4.data":       { pt: "Jan 2017 – Mar 2020", en: "Jan 2017 – Mar 2020" },
    "exp.5.data":       { pt: "Abr 2016 – Dez 2016", en: "Apr 2016 – Dec 2016" },

    /* --- Rodapé --------------------------------------------------------- */
    "rodape.contato":   { pt: "Contato", en: "Contact" },
    "rodape.email":     { pt: "E-mail", en: "Email" },

    // Seção de Contato, no fim da home.
    "contato.titulo":   { pt: "Contato", en: "Contact" },
    "contato.chamada":  { pt: "Vamos conversar?", en: "Let's talk?" },
    "contato.texto": {
      pt: "Se essa forma de pensar design e produto combina com os desafios da sua equipe, me escreva. O e-mail é o caminho mais direto; se preferir, me chame no WhatsApp ou no LinkedIn.",
      en: "If this way of thinking about design and product fits your team's challenges, write to me. Email is the most direct way to reach me; if you prefer, message me on WhatsApp or LinkedIn."
    },
    "rodape.social":    { pt: "Social",  en: "Social" },
    "rodape.copiar":    { pt: "Copiar endereço de e-mail", en: "Copy email address" },

    /* --- Mensagens e diálogos ------------------------------------------- */
    "lightbox.aria":    { pt: "Visualização ampliada", en: "Enlarged view" },
    "lightbox.fechar":  { pt: "Fechar",                en: "Close" },
    "lightbox.anterior":{ pt: "Imagem anterior",       en: "Previous image" },
    "lightbox.proxima": { pt: "Próxima imagem",        en: "Next image" },
    "toast.emailCopiado": { pt: "E-mail copiado", en: "Email copied" },
    "toast.temaClaro":  { pt: "Tema claro",  en: "Light theme" },
    "toast.temaEscuro": { pt: "Tema escuro", en: "Dark theme" },

    /* --- Metadados do documento ----------------------------------------- */
    "meta.titulo": {
      pt: "Ludgero Ricardo Abilino · Product Designer",
      en: "Ludgero Ricardo Abilino · Product Designer"
    },
    "meta.descricao": {
      pt: "Portfólio de Ludgero Ricardo Abilino — Product Designer com 15 anos de mercado, moldando experiências de aprendizagem e negócios em EdTech, T&D e produtos digitais B2B.",
      en: "Portfolio of Ludgero Ricardo Abilino — Product Designer with 15 years in the field, shaping learning and business experiences across EdTech, L&D and B2B digital products."
    }
  };

  global.PORTFOLIO_I18N = { UI: UI, IDIOMAS: ["pt", "en"], PADRAO: "pt" };
})(window);
