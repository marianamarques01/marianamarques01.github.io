/**
 * PT-BR mirror of content.ts.
 *
 * Keeps proper nouns, tech stack terms, and image/link data identical to the
 * English source (via the `projects` merge below) — only prose is
 * retranslated, so the two languages can never drift on the load-bearing
 * fields (shots, stack, urls, metric values).
 */
import { projects as baseProjects, type Project } from "./content";
import { essayGradingPt, type DeepDive } from "./essay-grading";

export const site = {
  name: "Mariana Marques",
  role: "Engenheira de Produto · Full-stack",
  location: "Belo Horizonte, MG",
  coordinates: "19.9167° S / 43.9345° W",
  phone: "(31) 98494-6938",
  email: "mariana.msamp@gmail.com",
  linkedin: "https://www.linkedin.com/in/mariana-marques-dev",
  github: "https://github.com/marianamarques01",
  instagram: "https://www.instagram.com/mrqsp",
  availability: "Disponível para vagas remotas",
  cv: {
    href: "/work/Curriculo_Mariana_Marques_Full_Stack.pdf",
    label: "Baixar CV",
  },
};

export const nav = {
  wordmark: "mariana marques",
  links: [
    { label: "Projetos", href: "/work" },
    { label: "Experiência", href: "/about#trajectory" },
    { label: "Sobre", href: "/about" },
    { label: "Contato", href: "/#contact" },
  ] as { label: string; href: string; hideOn?: "sm" | "md" }[],
  cta: "Contato",
};

export const hero = {
  eyebrow: "Engenheira de Produto · Full-stack — Belo Horizonte, MG",
  thesisLines: ["Design e engenharia,", "tratados como um", "único sistema contínuo."],
  subline:
    "Engenheira de produto com execução full stack e forte foco em frontend. Construo produtos inteligentes na interseção entre design e código — do primeiro frame no Figma até funcionalidades em produção potencializadas por LLMs — com experiência prática em aplicações web integradas a APIs REST e bancos de dados relacionais.",
  inquiry: "Para propostas e contato, envie um e-mail para",
  meta: {
    section: "001 / HERO",
    stack: "React · TypeScript · Next.js · Node.js · LLM / RAG",
  },
};

export const lab = {
  eyebrow: "Mariana Marques — Engenheira de Produto, Belo Horizonte MG",
  tagLeft: "Engenheira de Produto",
  tagRight: "Design · Código · IA",
  cue: "Explorar",
};

export const manifesto = {
  eyebrow: "A costura é o produto",
  lines: ["O software se torna real", "onde os sistemas", "encontram pessoas."],
  statement:
    "Esse ponto não é um handoff. É uma disciplina: entender o sistema fundo o bastante para que a complexidade pareça inevitável, legível e humana.",
  marginalia: [
    "A intenção sobrevive à implementação.",
    "Decisões de interface chegam à arquitetura.",
    "Inteligência ganha confiança pela evidência.",
  ],
};

export const practice = {
  eyebrow: "Uma prática, três movimentos",
  title: "Eu não repasso intenção adiante. Eu a levo até a produção.",
  intro:
    "As ferramentas mudam com o problema. O modelo de trabalho, não: enquadrar a coisa certa, construir a experiência inteira e depois provar que ela resiste ao mundo real.",
  principles: [
    {
      index: "01",
      verb: "Enquadrar",
      title: "Tornar o problema legível.",
      body:
        "Mapear atores, estados, restrições e modos de falha antes que o polimento da interface transforme suposições em decisões caras.",
      evidence: "Fluxos · protótipos · estados do produto · limites do sistema",
    },
    {
      index: "02",
      verb: "Construir",
      title: "Dominar a costura.",
      body:
        "Conectar o design de interação à arquitetura de frontend, APIs, dados e comportamento de IA, para que o produto se leia como um sistema coerente.",
      evidence: "React · TypeScript · Next.js · Python · PostgreSQL",
    },
    {
      index: "03",
      verb: "Provar",
      title: "Evidência, não teatro.",
      body:
        "Usar testes, observabilidade, acessibilidade e ciclos de avaliação para tornar experiências ambiciosas confiáveis depois da demonstração.",
      evidence: "Playwright · Vitest · Sentry · RAG · Avaliação de LLM",
    },
  ],
};

type ProjectTranslation = {
  role: string;
  thesis: string;
  description: string;
  evidenceLabel?: string;
  evidence: string[];
  metricLabel: string;
  deep?: DeepDive;
};

const projectTranslations: Record<Project["id"], ProjectTranslation> = {
  miniconsole: {
    role: "Desenvolvimento de software e hardware",
    thesis: "Miniconsole com ESP32 criado como presente, com jogos, áudio, câmera e painel web.",
    description: "Criado como presente de aniversário para minha namorada, o miniconsole alcançou mais de 1,8 milhão de pessoas depois que ela compartilhou um vídeo no TikTok. Para nosso aniversário de namoro, desenvolvi uma versão aprimorada que reúne software embarcado, hardware e interfaces.",
    evidenceLabel: "Destaques",
    evidence: [
      "Mais jogos e display maior, com resolução melhor",
      "Sistema de áudio e bateria recarregável integrada",
      "Câmera com cabine de fotos web",
      "Painel web para configuração e gerenciamento",
      "Para o futuro: GPS, mapas e navegação",
    ],
    metricLabel: "",
  },
  speak: {
    role: "Engenheira de Produto · Full-stack, de ponta a ponta",
    thesis: "Plataforma de prática deliberada em que líderes gravam pequenas práticas de fala, recebem retorno de uma mentora e acompanham a evolução em um plano de quatro meses.",
    description: "Programas de comunicação para lideranças costumam ficar em workshops pontuais, sem prática entre os encontros e sem retorno sobre a própria fala. O Speak, Líder resolve isso com um ciclo contínuo: a pessoa grava pequenas práticas no dia a dia, uma mentora revisa e a evolução fica visível ao longo de um plano de quatro meses.\n\nUma plataforma multiempresa com três perfis. A participante vê o foco do ciclo, grava pelo app com pausa, refazer e nível de voz ao vivo, e recebe o retorno no próprio aparelho. A mentora monta planos de até quatro etapas, ouve as gravações e publica um retorno estruturado, apoiada por uma transcrição automática com muletas, pausas e repetições marcadas; um toque numa palavra leva o áudio até aquele trecho. A administração cuida da equipe, das mentoras, do catálogo de práticas e do Raio-X de Comunicação, um quiz público que serve de porta de entrada. Fui responsável pelo produto de ponta a ponta: modelagem de domínio, banco e autorização, APIs, worker de processamento, app mobile, painel web e interface.",
    evidenceLabel: "Arquitetura e decisões",
    evidence: [
      "Monorepo com app Expo, painel Next.js, contratos TypeScript compartilhados e infraestrutura Supabase versionada",
      "Isolamento entre empresas e papéis com Row Level Security, regras críticas em funções SQL e privilégios que poderiam contornar o RLS revogados",
      "Áudio privado de ponta a ponta: upload por URL assinada, com tamanho, MIME e ETag conferidos antes da fila, e envio retomado se o app for fechado",
      "Fila no Postgres com lease, fencing token e backoff exponencial; um worker Node no Fly.io valida a mídia com ffprobe, rejeita áudio sem fala e gera transcrição e métricas de voz",
      "34 migrations como fonte de verdade e 264 testes SQL de schema, autorização e fila",
      "Identidade própria com a vírgula como símbolo de pausa e escuta, mascote animado, retorno háptico e respeito à redução de movimento",
    ],
    metricLabel: "",
  },
  avaliza: {
    role: "Líder de Frontend · Desenvolvedora Full-Stack · UI/UX Design",
    thesis:
      "Plataforma de garantia locatícia que conecta equipes internas, imobiliárias e inquilinos.",
    description:
      "Plataforma multi-tenant que cobre análise de crédito, ativação de garantia, contratos, atendimento, inadimplência, jurídico, financeiro e renovações.\n\nComo desenvolvedora full-stack e líder de frontend, ajudei a definir a arquitetura do frontend e transformei regras de negócio complexas em fluxos para diferentes grupos de usuários. Trabalhei diretamente com stakeholders para esclarecer requisitos, desenhar interfaces e entregar funcionalidades ao longo de todo o ciclo da garantia locatícia.",
    evidenceLabel: "Minhas contribuições",
    evidence: [
      "Defini a arquitetura do frontend com Next.js, TypeScript e uma camada Backend for Frontend integrada às APIs Django REST.",
      "Construí interfaces e fluxos baseados em perfis para equipes internas, imobiliárias e inquilinos.",
      "Entreguei funcionalidades de ativação de garantia, chamados de suporte, contas a pagar, inadimplência e jurídico.",
      "Criei componentes de UI reutilizáveis e cuidei de validação, permissões e integração com APIs nos fluxos conectados.",
    ],
    metricLabel: "",
  },
  reppub: {
    role: "Product Design + Engenharia Full-stack",
    thesis: "Plataforma de moradia compartilhada que forma grupos compatíveis e conecta à locação.",
    description:
      "Uma plataforma B2B2C que conecta candidatos a moradia compartilhada, forma grupos com score de compatibilidade e os encaminha para o fluxo imobiliário de locação — sem fragmentar a jornada entre redes sociais, planilhas e negociação manual.",
    evidenceLabel: "Destaques",
    evidence: [
      "Matching multidimensional por localização, orçamento, rotina e estilo de convivência",
      "Onboarding B2C para candidatos e dashboards B2B para imobiliárias em um único produto",
      "Superfícies de candidato, imobiliária e admin com suporte white-label",
      "Algoritmo de matching desacoplado de crédito, contratos e infraestrutura de locação",
    ],
    metricLabel: "dimensões de compatibilidade no matching",
  },
  broto: {
    role: "Produto, design e desenvolvimento full-stack",
    thesis: "Plataforma de preparação para o ENEM com rotina adaptativa, correção de redação por IA e um broto virtual que cresce conforme o aluno estuda.",
    description:
      "O aluno estuda sem método, não sabe onde está mais fraco e larga a rotina depois de poucas semanas. A redação é a maior dor do ENEM e a correção humana frequente não escala; a escola tem conteúdo bom parado em PDFs e não sabe quem parou de estudar.\n\nO Broto junta questões de provas anteriores, rotina adaptativa, correção de redação por IA e gamificação: o aluno cuida de um broto virtual que ganha XP e cresce de semente a flor. Um modelo de Bayesian Knowledge Tracing atualiza o domínio de cada tópico a cada resposta e gera a rotina da semana, ao lado de flashcards com FSRS, simulados e um tira-dúvidas com RAG sobre o material da própria turma. As instituições têm um painel professor → escola → rede com alertas de risco de abandono e mapa de habilidades da turma.",
    evidenceLabel: "Destaques",
    evidence: [
      "Correção de redação por competência (C1 a C5), com marcações trecho a trecho e motor RAG ancorado na cartilha oficial do INEP",
      "Bayesian Knowledge Tracing por tópico alimentando a rotina adaptativa, flashcards com FSRS e um Broto IA que classifica o tipo de erro",
      "Painel institucional com RBAC, status de engajamento, alertas de abandono, mapa de habilidades, importação em lote e relatório em PDF",
      "Monorepo com Turborepo e mais de 40 Edge Functions em Deno com camada de autorização centralizada",
      "Multi-tenant com Row Level Security em 47 migrations versionadas, rumo ao white-label",
      "TypeScript strict, Vitest e Deno test, CI, Sentry em produção e HTML de questões sanitizado com DOMPurify",
    ],
    metricLabel: "",
    deep: essayGradingPt,
  },
  fazenda: {
    role: "Produto, design e desenvolvimento full-stack",
    thesis: "Um jogo de fazenda em 3D dentro do Broto, direto no navegador: cada sessão de estudo vira mana para plantar, construir e trazer a vila de volta à vida.",
    description:
      "Tudo começa com a primeira chuva depois de uma longa seca. A vila está vazia, e o aluno ajuda os moradores a voltar: planta, constrói e explora um vale com fazenda, floresta, nascente e a vila no fim da estrada.\n\nO jogo usa o mesmo plano de estudos da plataforma. O Broto, personagem que acompanha o aluno, sugere o que estudar, e cada sessão vira mana para gastar na fazenda. Nada se perde quando o aluno some uns dias: a planta espera.",
    evidenceLabel: "Destaques",
    evidence: [
      "Mundo 3D em tempo real no navegador, sem instalar nada",
      "Sugestões de estudo dentro do jogo, tiradas do plano do aluno e dos tópicos em que ele mais erra",
      "Abertura animada, Capítulo 1: a chuva cai e o Broto nasce da terra seca",
      "Criador de personagem com pele, cabelo, rosto, roupa e acessórios",
      "Mapa do vale com nove lugares, da fazenda à vila e à nascente",
      "Em acesso antecipado",
    ],
    metricLabel: "",
  },
  "sws-prospeccao": {
    role: "Produto, desenvolvimento full-stack e deploy",
    thesis: "Inteligência comercial que lê fontes públicas oficiais todos os dias e transforma documentos soltos em oportunidades de venda para uma empresa de segurança e facilities.",
    description:
      "Uma empresa de serviços terceirizados vende melhor quando chega antes da concorrência: no começo da obra, na entrega do prédio ou meses antes de um contrato público vencer. Essas informações existem, mas ficam espalhadas em portais oficiais, planilhas mensais da Prefeitura, APIs de compras públicas e no Diário Oficial.\n\nO sistema coleta seis fontes oficiais todo dia e leva cada registro por coletar → extrair → deduplicar → qualificar → abordar → acompanhar. Cada oportunidade responde a quatro perguntas: por que agora, quem procurar, como falar com essa pessoa e qual o próximo passo. A IA entra só onde há texto livre (editais); o que move a prioridade são regras explícitas e auditáveis, e nada é enviado automaticamente.",
    evidenceLabel: "Destaques",
    evidence: [
      "~3.700 oportunidades qualificadas em São Paulo, 330 de prioridade alta, 243 obras públicas com vencedor identificado e 471 já com contato",
      "Coleta incremental diária de alvarás, PNCP, Diário Oficial, licenças ambientais e CNPJ, com novas tentativas, detecção de mudança por hash e painel de saúde por fonte",
      "Deduplicação que junta chaves fortes automaticamente e sugere parecidos (mesmo lote, endereço normalizado, similaridade ponderada por IDF) para revisão humana",
      "Dois eixos de pontuação editáveis, prioridade comercial e confiança nos dados, recalculados na hora e com a contribuição de cada critério",
      "Claude lê editais página a página (com OCR) e cita documento, página e trecho de cada exigência; depois compara com o cadastro, calcula custos e monta o plano de ação",
    ],
    metricLabel: "",
  },
  spacesense: {
    role: "Engenheira de Produto (solo)",
    thesis: "Scanner de disco para macOS com suporte a projetos, Docker, caches e APFS.",
    description:
      "Um utilitário desktop com sensação nativa que entende projetos, caches, artefatos do Docker, APFS, hardlinks e symlinks — mantendo a interface responsiva durante varreduras longas.",
    evidence: [
      "Scanner assíncrono com cancelamento em tempo real",
      "Cálculo de tamanho físico com reconhecimento de APFS",
      "Volumes, imagens e containers parados do Docker",
      "Cache local para varreduras repetidas quase instantâneas",
    ],
    metricLabel: "ecossistemas de desenvolvedor detectados",
  },
  superenge: {
    role: "Desenvolvedora Frontend (solo)",
    thesis: "Ferramenta interna para gerar assinaturas de e-mail com preview ao vivo e exportação HTML.",
    description:
      "A Superenge é construtora de obras civis industriais e corporativas turnkey, ativa desde 2009. Gerador interno de assinatura de e-mail: colaboradores preenchem um formulário curto, veem o layout institucional ao vivo e copiam HTML que renderiza de forma confiável no Gmail e no Outlook.",
    evidence: [
      "Pré-visualização ao vivo sincronizada com o formulário",
      "HTML em tabelas com estilos inline para clientes de e-mail",
      "Selos PBQP-H e ISO integrados ao template",
      "Paleta e tipografia corporativas travadas",
    ],
    metricLabel: "exportação HTML pronta para colar",
  },
  "fumec-criativa": {
    role: "Desenvolvimento web",
    thesis: "Uma vitrine criativa para os cursos de Computação Gráfica e Design de Jogos da FUMEC.",
    description:
      "Site que reúne trabalhos de estudantes de Computação Gráfica e Design de Jogos da FUMEC, com uma vitrine pública e área administrativa.",
    evidence: [
      "Trabalhos de estudantes de computação gráfica e design de jogos",
      "Seções para projetos, jogos, blog e atividades de extensão",
      "Área administrativa",
    ],
    metricLabel: "cursos criativos",
  },
  fumec: {
    role: "Desenvolvedora Frontend (solo)",
    thesis: "Landing page do curso de Computação Gráfica da FUMEC e fluxo de inscrição.",
    description:
      "Uma experiência institucional para o Bacharelado em Computação Gráfica da FUMEC — o único curso superior dessa natureza no Brasil — construída para traduzir laboratórios, trilhas de carreira e reconhecimento do MEC em uma narrativa clara de matrícula.",
    evidence: [
      "Grade, laboratórios e possibilidades de carreira em uma narrativa contínua",
      "Caminho de inscrição ligado ao fluxo oficial do processo seletivo",
      "Layout responsivo pensado para descoberta mobile-first",
      "Sistema visual alinhado à marca de um curso criativo-tecnológico",
    ],
    metricLabel: "nota do curso no MEC em destaque",
  },
  liderban: {
    role: "Desenvolvedora Full-stack (solo)",
    thesis: "Tema WordPress sob medida e CMS para empresa de saneamento móvel.",
    description:
      "A Liderban é uma empresa brasileira de saneamento móvel que leva infraestrutura sanitária onde o acesso ao saneamento básico ainda é um desafio. Tema WordPress sob medida e sistema editorial para o site institucional.",
    evidence: ["Tema sob medida", "Integração com Instagram", "SEO estruturado"],
    metricLabel: "páginas estáticas unificadas em um CMS",
  },
  link: {
    role: "Desenvolvedora Frontend (solo)",
    thesis: "Site estático em React para agência de comunicação estratégica, com páginas orientadas a dados e deploy automatizado.",
    description:
      "A LINK é agência de comunicação estratégica — assessoria de imprensa, marketing digital, gestão de crise — com escritórios em BH, SP, Rio e Brasília. Site estático em React com rotas de serviço dinâmicas, cases e deploy automatizado.",
    evidence: ["Conteúdo orientado a dados", "CSS responsivo sob medida", "Deploy automatizado"],
    metricLabel: "dependências de backend",
  },
  cineclube: {
    role: "Design + Frontend",
    thesis: "Site de cineclube com arte SVG procedural e carteirinha gerada no navegador.",
    description:
      "Um site guiado pela identidade visual, com arte procedural em SVG e uma carteirinha de sócio gerada no navegador.",
    evidence: ["Arte procedural", "Carteirinha via Canvas + QR", "Acessibilidade de movimento"],
    metricLabel: "carteirinha gerada no client-side",
  },
  desenvolve: {
    role: "Engenheira Frontend Líder · UI/UX Design · Apoio em backend quando necessário",
    thesis: "LMS de bootcamp municipal com cursos, trilhas, avaliações, tutor IA e match de vagas.",
    description:
      "Um programa público-privado construído com prefeituras: moradores aprendem desenvolvimento full-stack por meio de aprendizagem baseada em projetos — um app e um site já no primeiro semestre — dentro de uma plataforma do aluno com cursos, trilhas, projetos e avaliações, com apoio de um tutor de IA 24h e uma rede de conexão a vagas em empresas parceiras.",
    evidenceLabel: "Destaques",
    evidence: [
      "LMS do aluno: cursos, trilhas, projetos e avaliações em um único dashboard",
      "Tutor de IA 24h dentro da plataforma para tirar dúvidas dos alunos",
      "Rede interna de conexão a vagas em empresas parceiras",
      "Expansão multi-cidade, com onboarding de prefeituras turma a turma",
    ],
    metricLabel: "",
  },
  collectycard: {
    role: "Engenheira de Produto (solo)",
    thesis: "Marketplace de photocards de K-pop com CEGs, trocas P2P, chat e reputação.",
    description:
      "Um marketplace mobile-first para a comunidade de colecionadores de photocards de K-pop, unificando compras coletivas (CEGs), trocas P2P, coleção pessoal, chat e reputação entre colecionadores. Reescrito de um protótipo em Ionic/Angular para um app universal em Expo — iOS, Android e Web — com Supabase cuidando de autenticação, dados, storage e realtime.",
    evidenceLabel: "Destaques",
    evidence: [
      "Criação e gestão de CEGs com status por participante",
      "Mercado P2P com reserva de anúncio e estados de venda",
      "Chat e notificações em tempo real via Supabase Realtime",
      "Cadastro em etapas com busca de CEP via ViaCEP e exportação de dados (LGPD)",
    ],
    metricLabel: "",
  },
  vinilvivo: {
    role: "Desenvolvedora Frontend (solo)",
    thesis: "Landing page de spray para limpeza de vinil com specs, vídeo e checkout.",
    description:
      "Uma landing page para um spray de limpeza de vinil, feita para tornar visível um problema invisível — a poeira do sulco, não a da capa. Química do produto, rendimento de uso e um vídeo explicativo ficam acima da dobra, ao lado de um caminho de compra pronto para loja.",
    evidence: [
      "Vitrine estática em React com carrinho no client-side",
      "Estatísticas educativas do produto (pH, rendimento, tempo de secagem) na hero",
      "Identidade visual escura sob medida, com motivos de vinil e toca-discos",
      "Vídeo explicativo embutido ao lado do CTA principal",
    ],
    metricLabel: "tempo de secagem, do spray à estante",
  },
  sacha: {
    role: "Design + Frontend",
    thesis: "Protótipo educacional de alfabetização em IA com diálogo guiado e atividades no app.",
    description:
      "Um protótipo educacional — Safe AI-Chatbot Highly Anthropomorphized — que ajuda aprendizes a encontrar a Inteligência Artificial com calma, curiosidade e pensamento crítico. Diálogo, conceitos curados e atividades no app compartilham uma mesma voz narrativa, conduzida por um mascote literário.",
    evidence: [
      "Diálogo interativo com SACHA como ponto de entrada conversacional guiado",
      "Exploração curada de conceitos sobre modelos estatísticos e probabilísticos",
      "Atividades no app que vão além da leitura passiva",
      "Parceria de pesquisa com IFES Campus Vitória e UCLouvain",
    ],
    metricLabel: "trilhas de aprendizagem em uma jornada",
  },
  sws: {
    role: "Desenvolvedora Frontend (solo)",
    thesis: "Site institucional de segurança e facilities com catálogo de serviços e captura de leads.",
    description:
      "Site institucional para uma empresa paulista de segurança e facilities ativa desde 2004 — portaria, recepção, limpeza e vigilância remota para edifícios comerciais, obras e condomínios.",
    evidence: [
      "Catálogo de serviços cobrindo controle de acesso, limpeza e vigilância remota",
      "Funil de leads com agendamento de visitas para condomínios e prédios comerciais",
      "Páginas de marketing responsivas entregues como SPA estática em React",
      "Posicionamento para terceirização integrada de segurança e facilities",
    ],
    metricLabel: "linhas de serviço em um funil de leads",
  },
};

export const projects: { intro: string; items: Project[] } = {
  intro:
    "Projetos selecionados em SaaS, EdTech, PropTech e sites institucionais — com stack, escopo e o que foi entregue.",
  items: baseProjects.items.map((project) => {
    const t = projectTranslations[project.id];
    return {
      ...project,
      role: t.role,
      thesis: t.thesis,
      description: t.description,
      evidenceLabel: project.evidenceLabel ? t.evidenceLabel : undefined,
      evidence: t.evidence,
      deep: t.deep,
      metric: project.metric ? { ...project.metric, label: t.metricLabel } : undefined,
    };
  }),
};

export const about = {
  meta: "002 / SOBRE MIM",
  heading: "Sobre mim",
  eyebrow: "Mariana Marques — Engenheira de Produto",
  title: "Da ideia ao produto no ar: penso,\u00a0desenho e construo.",
  paragraphs: [
    "Desenvolvedora full stack desde 2022, com experiência em aplicações web, integração com APIs e sistemas corporativos, da definição da solução à produção. Atuo na liderança da arquitetura e do desenvolvimento front-end, com contribuições no back-end.",
    "Experiência crescente em engenharia de IA aplicada — integração de LLMs via API, pipelines de RAG e arquiteturas orientadas a agentes — desenvolvida na construção da Broto, plataforma de aprendizagem adaptativa com IA. Atuação em ambientes ágeis, colaboração com designers e engenheiros backend, e experiência em produtos educacionais, industriais e corporativos.",
  ],
  cta: "Projetos selecionados ↓",
};

export const stacks = {
  label: "Stacks",
  groups: [
    {
      name: "Front-end",
      items: [
        "React",
        "React Native",
        "Next.js",
        "Angular",
        "Vue.js",
        "Quasar",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "SASS",
        "Tailwind CSS",
        "Redux",
        "NgRx",
        "RxJS",
        "Zustand",
        "Vite",
        "Electron",
        "Expo",
        "Micro-Frontends (MFEs)",
        "Canvas API",
        "SVG",
        "Figma",
        "UX/UI",
      ],
    },
    {
      name: "Back-end",
      items: [
        "Node.js",
        "Express",
        "NestJS",
        "Django",
        "Python",
        "Java (Spring Boot)",
        "Deno",
        "PHP",
        "RESTful APIs",
        "JWT Authentication",
        "Worker Threads",
      ],
    },
    {
      name: "Dados & infra",
      items: [
        "PostgreSQL",
        "MySQL",
        "MariaDB",
        "MongoDB",
        "Prisma",
        "Supabase",
        "Docker",
        "Kubernetes",
        "RabbitMQ",
        "Redis",
        "Prometheus",
        "Grafana",
        "Git & GitHub",
        "GitHub Actions",
        "CI/CD",
        "Vercel",
        "WordPress",
      ],
    },
    {
      name: "IA / LLM Engineering",
      items: [
        "OpenAI",
        "AWS Bedrock",
        "Integração com APIs de LLM (OpenAI/Anthropic)",
        "Pipelines de RAG",
        "Embeddings",
        "Prompt engineering",
        "Arquiteturas orientadas a agentes",
      ],
    },
    {
      name: "Testes & qualidade",
      items: ["Jest", "React Testing Library", "Playwright", "Vitest", "Sentry"],
    },
    {
      name: "Ferramentas & práticas",
      items: [
        "Clean Code",
        "SOLID",
        "Design Patterns",
        "Layered Architecture",
        "Microservices",
        "Metodologias Ágeis (Scrum, Kanban)",
        "Documentação Técnica",
        "JSDoc",
      ],
    },
  ],
};

export const trajectory = {
  eyebrow: "Experiência profissional",
  title: "Experiência",
  lead: "Engenharia de produto em times ágeis — educação, indústria e corporativo.",
  stat: "4+ anos de experiência",
  intro:
    "Equipes multidisciplinares e produtos que vão de dashboards e IoT a SaaS multi-tenant e plataformas com IA.",
  steps: [
    {
      org: "Avaliza",
      role: "Desenvolvimento Full Stack e Liderança Técnica Front-end",
      period: "",
      shift:
        "Atuação inicialmente pela PEC TEC, seguida de contratação direta. Liderança da arquitetura e desenvolvimento do front-end do Avaliza 2.0, com contribuições no back-end em fluxos de crédito, inadimplência e jurídico.",
    },
    {
      org: "Afilio",
      role: "Desenvolvedora Front-end",
      period: "Projeto temporário concluído em 2026",
      shift:
        "Interfaces em Vue.js, Quasar e TypeScript a partir de protótipos no Figma; integração com APIs REST; autenticação, segurança e controle de acesso por perfis.",
    },
    {
      org: "PEC TEC",
      role: "Desenvolvimento Full Stack e Liderança Técnica Front-end",
      period: "Início em 2025",
      shift:
        "Refatoração de sistema de gestão e desenvolvimento de plataformas educacionais com recursos de IA. Liderança da arquitetura e estruturação do front-end de um LMS criado do zero.",
    },
    {
      org: "Vale",
      role: "Estagiária de BI e Desenvolvimento",
      period: "Dez 2023 – Dez 2024",
      shift:
        "Dashboards, aplicações internas e rotinas automatizadas; gerenciamento de bancos de dados e relatórios para a área de Suprimentos.",
    },
    {
      org: "green4T",
      role: "Estagiária de Soluções de Desenvolvimento",
      period: "Jan 2023 – Dez 2023",
      shift:
        "Programação de placas de IoT integradas a interfaces web; design UI/UX de aplicações para monitoramento de dispositivos.",
    },
    {
      org: "Teknisa",
      role: "Estagiária de Desenvolvimento Full-Stack",
      period: "Abr 2022 – Jan 2023",
      shift:
        "Funcionalidades frontend e backend para sistemas corporativos do setor alimentício; integração com APIs REST e manutenção em produção.",
    },
  ],
};

export const education = {
  label: "Formação acadêmica",
  items: [
    {
      degree: "Bacharelado em Ciência da Computação",
      institution: "Universidade FUMEC",
      location: "Belo Horizonte, Brasil",
      period: "Previsão: dez. 2026 · Bolsa integral pelo 1º lugar no vestibular",
    },
    {
      degree: "Curso Técnico em Informática",
      institution: "IFMG",
      location: "Belo Horizonte, Brasil",
      period: "Concluído em 2021",
    },
  ],
};

export const certifications = {
  label: "Cursos e certificações",
  items: [
    "Lógica de Programação — Meninas Programadoras (USP)",
    "TypeScript Avançado, Vue e SQL — Udemy",
    "Certificado Profissional em UX Design — Google",
    "Desenvolvimento Java Web com Spring Boot — Alura",
    "Certificado de Proficiência em Inglês (C2) — EF SET",
  ],
};

export const work = {
  videoLabel: "Ver vídeo",
  visitLabel: "Visitar site",
  kicker: "Produtos selecionados / 2023—2025",
  roleLabel: "Função",
  yearLabel: "Ano",
  domainLabel: "Domínio",
  stackLabel: "Stack",
  scaleLabel: "Escala",
  provenLabel: "Construído no produto",
  surfaceNote: "Superfície do produto / sistema em produção",
  summaryNote: "Produto entregue / registro do projeto",
  systemNote: "Modelo do sistema / lógica de funcionamento",
  landingKicker: "Sites institucionais, ferramentas internas e projetos pessoais",
  landingTitle: "Mais projetos, ideias e experimentos.",
  tabsLabel: "Tipo de projeto",
  tabFeatured: "Produtos em destaque",
  tabMore: "Mais projetos, ideias e experimentos",
  prevLabel: "Anterior",
  nextLabel: "Próximo",
};

export const contact = {
  eyebrow: "O próximo sistema começa com uma conversa",
  title: "Me traga o problema que não cabe direitinho em uma única disciplina.",
  note:
    "Disponível para vagas remotas de engenharia de produto, full-stack e frontend — e colaborações selecionadas em produto, frontend e IA aplicada.",
  headline: "Não sabe o que seu produto precisa?",
  subline: "Vamos descobrir juntas.",
  cta: "Falar comigo",
  footer: {
    email: "Email",
    phone: "Telefone",
    status: "Status",
    social: "Redes",
  },
};

export const proof = {
  items: [
    "Engenheira de Produto · Full-stack · foco em frontend",
    "Design + Código + IA",
    "React · TypeScript · Next.js · Node.js",
    "SaaS multi-tenant · funcionalidades com LLM",
    "Disponível para vagas remotas",
  ],
};

export const home = {
  workLabel: "Projetos",
  archiveLabel: "Meus trabalhos",
  practiceLabel: "Como trabalho",
  viewAllWork: "Ver todos os trabalhos",
  aboutLink: "Ler história completa",
};
