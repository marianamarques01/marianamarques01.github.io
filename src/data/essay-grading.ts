/**
 * Broto's distributed essay grading: the engineering story inside the Broto case.
 * Every number was measured locally with a simulated AI, and the copy must keep saying so.
 */

type Bar = { label: string; value: string; amount: number };

export type DeepDive = {
  /** anchor on /work */
  id: string;
  link: string;
  title: string;
  problem: { label: string; text: string };
  solution: { label: string; text: string };
  flow: { label: string; lanes: { name: string; steps: { name: string; text: string }[] }[] };
  decisions: { label: string; items: { name: string; text: string }[] };
  results: { label: string; conditions: string; bars: { title: string; before: Bar; after: Bar }[]; facts: string[] };
  stackLabel: string;
  stack: string[];
};

const id = "broto-redacoes";

const stack = [
  "TypeScript",
  "Deno",
  "React",
  "PostgreSQL",
  "Supabase",
  "RabbitMQ",
  "Redis",
  "Docker",
  "Prometheus",
  "Grafana",
  "Python",
  "FastAPI",
  "GitHub Actions",
];

export const essayGradingEn: DeepDive = {
  id,
  link: "How essay grading scales",
  title: "Essay grading with distributed processing",
  problem: {
    label: "Problem",
    text: "AI essay grading ran inside the student's own request: if the AI was slow, the request failed, and every retry paid for the AI again. Elsewhere in the system, answers sent at the same time overwrote each other, and the student lost points.",
  },
  solution: {
    label: "Solution",
    text: "Submitting can now just record the request and respond right away, while workers grade in the background. PostgreSQL holds the state of each grading job, RabbitMQ distributes the work, and Redis enforces the AI usage limit.",
  },
  flow: {
    label: "The path of an essay",
    lanes: [
      {
        name: "Inside the request",
        steps: [
          { name: "Student", text: "Submits the essay and gets a response right away." },
          { name: "PostgreSQL", text: "Saves the essay, its state, and the queue notice together." },
        ],
      },
      {
        name: "In the background",
        steps: [
          { name: "RabbitMQ", text: "Hands the work out to whoever is free." },
          { name: "Workers", text: "Grade in parallel and save each step to PostgreSQL." },
          { name: "Redis", text: "Clears each call within the usage limit." },
          { name: "AI", text: "Evaluates the essay." },
        ],
      },
    ],
  },
  decisions: {
    label: "Technical decisions",
    items: [
      { name: "Transactional outbox", text: "The essay and its queue notice are saved together, so no request gets lost." },
      { name: "Lease with fencing token", text: "If a worker goes down, another takes over, and the old one can't write over it." },
      { name: "Checkpoints", text: "Grading resumes where it stopped, without repeating AI steps already saved." },
      { name: "Conditional writes", text: "Simultaneous answers don't erase each other." },
      { name: "Old mode kept as the default", text: "The migration can happen gradually." },
    ],
  },
  results: {
    label: "Results",
    conditions: "Measured in a local environment, with a simulated AI.",
    bars: [
      {
        title: "Essays graded per second",
        before: { label: "1 worker", value: "1.8", amount: 1.8 },
        after: { label: "16 workers", value: "28.6", amount: 28.6 },
      },
      {
        title: "Points saved from 30 simultaneous answers",
        before: { label: "Before", value: "45 of 450", amount: 45 },
        after: { label: "Now", value: "All of them", amount: 450 },
      },
      {
        title: "Time to load the engagement summary for 6 classes",
        before: { label: "Before", value: "601 ms", amount: 601 },
        after: { label: "Now", value: "175 ms", amount: 175 },
      },
    ],
    facts: [
      "In a spike from 1 to 20 submissions per second, 426 of 426 essays were accepted and graded, with submissions answered in up to 38 ms at p95.",
      "12 failure scenarios tested, including services going down.",
    ],
  },
  stackLabel: "Technologies",
  stack,
};

export const essayGradingPt: DeepDive = {
  id,
  link: "Como a correção escala",
  title: "Correção de redações com processamento distribuído",
  problem: {
    label: "Problema",
    text: "A correção da redação por IA acontecia dentro do próprio pedido do aluno: se a IA demorasse, o pedido falhava e cada nova tentativa pagava a IA de novo. Em outra parte do sistema, respostas enviadas ao mesmo tempo sobrescreviam umas às outras, e o aluno perdia pontos.",
  },
  solution: {
    label: "Solução",
    text: "O envio agora pode só registrar o pedido e responder na hora, enquanto workers corrigem em segundo plano. O PostgreSQL guarda o estado de cada correção, o RabbitMQ distribui o trabalho e o Redis controla o limite de uso da IA.",
  },
  flow: {
    label: "O caminho de uma redação",
    lanes: [
      {
        name: "Dentro do pedido",
        steps: [
          { name: "Aluno", text: "Envia a redação e recebe a resposta na hora." },
          { name: "PostgreSQL", text: "Grava juntos a redação, o estado e o aviso para a fila." },
        ],
      },
      {
        name: "Em segundo plano",
        steps: [
          { name: "RabbitMQ", text: "Entrega o trabalho a quem estiver livre." },
          { name: "Workers", text: "Corrigem em paralelo e salvam cada etapa no PostgreSQL." },
          { name: "Redis", text: "Libera cada chamada dentro do limite de uso." },
          { name: "IA", text: "Avalia a redação." },
        ],
      },
    ],
  },
  decisions: {
    label: "Decisões técnicas",
    items: [
      { name: "Transactional outbox", text: "A redação e o aviso para a fila são gravados juntos, então nenhum pedido se perde." },
      { name: "Lease com fencing token", text: "Se um worker cai, outro assume, e o antigo não consegue gravar por cima." },
      { name: "Checkpoints", text: "A correção continua de onde parou, sem repetir etapas da IA já salvas." },
      { name: "Escrita condicional", text: "Respostas simultâneas não apagam umas às outras." },
      { name: "Modo antigo mantido como padrão", text: "A migração pode ser gradual." },
    ],
  },
  results: {
    label: "Resultados",
    conditions: "Medidos em ambiente local, com IA simulada.",
    bars: [
      {
        title: "Correções por segundo",
        before: { label: "1 worker", value: "1,8", amount: 1.8 },
        after: { label: "16 workers", value: "28,6", amount: 28.6 },
      },
      {
        title: "Pontos gravados em 30 respostas simultâneas",
        before: { label: "Antes", value: "45 de 450", amount: 45 },
        after: { label: "Agora", value: "Todos", amount: 450 },
      },
      {
        title: "Tempo do resumo de engajamento de 6 turmas",
        before: { label: "Antes", value: "601 ms", amount: 601 },
        after: { label: "Agora", value: "175 ms", amount: 175 },
      },
    ],
    facts: [
      "Em um pico de 1 para 20 envios por segundo, 426 de 426 redações foram aceitas e corrigidas, com resposta ao envio em até 38 ms no p95.",
      "12 cenários de falha testados, incluindo queda de serviços.",
    ],
  },
  stackLabel: "Tecnologias",
  stack,
};
