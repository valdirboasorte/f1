
// Event templates
export const EVENT_DECK = {
  entrevista: [
    { text: "Você critica publicamente a direção de prova.", effects: { rep: -4, media: +4, stress: +2 } },
    { text: "Você elogia o trabalho da equipe ao vivo na TV.", effects: { team: +3, rep: +2 } },
    { text: "Entrevista polêmica: cutuca um rival do grid.", effects: { rival: +1, rep: +1, media: +3 } },
    { text: "Resposta fria e profissional.", effects: { rep: +1, stress: -1 } },
  ],
  equipe: [
    { text: "Chefe de equipe ordena jogo de equipe a favor do companheiro.", effects: { team: -3, morale: -2 } },
    { text: "Atualização de aerodinâmica chega antes para você.", effects: { carForm: +2, team: +2 } },
    { text: "Falha no pit-stop custa posições.", effects: { stress: +2, morale: -2 } },
    { text: "Novo engenheiro de pista melhora comunicação.", effects: { team: +2, morale: +2 } },
  ],
  tecnica: [
    { text: "Problema de câmbio durante a corrida.", effects: { dnf: 0.25, carForm: -2, stress: +1 } },
    { text: "Pneus no ponto: ritmo de corrida melhora.", effects: { pace: +2 } },
    { text: "Motor perde potência.", effects: { carForm: -3 } },
    { text: "Chuva inesperada: seu talento em piso molhado aparece.", effects: { pace: +3 } },
  ],
  pessoal: [
    { text: "Noite mal dormida.", effects: { stress: +2, focus: -1 } },
    { text: "Sessão extra no simulador.", effects: { focus: +2, pace: +1 } },
    { text: "Pressão da mídia nas redes sociais.", effects: { stress: +1, media: +2 } },
    { text: "Boa terapia esportiva.", effects: { stress: -2 } },
  ],
  intriga: [
    { text: "Toque com rival em treino: clima azeda.", effects: { rival: +2, stress: +1 } },
    { text: "Bate-boca na reunião de pilotos.", effects: { rep: -1, media: +2 } },
    { text: "Rival reconhece sua corrida e aperta a mão.", effects: { rep: +2, stress: -1 } },
    { text: "Rumor de contrato com outra equipe.", effects: { market: +2, team: -1 } },
  ],
};

export const POST_RACE_POOL = [
  { id: "glowing_interview", title: "Entrevista elogiando a equipe", description: "Aumenta reputação e moral, reduz stress.", effects: { rep: 3, morale: 4, stress: -2 }, backfire: { rep: -2, morale: -1, stress: 2 } },
  { id: "call_out_rival", title: "Provocar rival na mídia", description: "Mais visibilidade, pode reduzir moral.", effects: { rep: 2, morale: -2, stress: 3 }, backfire: { rep: -4, morale: -3, stress: 4 } },
  { id: "extra_sim", title: "Sessão extra no simulador", description: "Melhora forma e moral; reduz stress ligeiramente.", effects: { morale: 2, stress: -1, carForm: 1 }, backfire: { morale: -1, stress: 2, carForm: 0 } },
  { id: "team_party", title: "Festa com a equipe", description: "Aumenta moral mas pode prejudicar reputação.", effects: { morale: 5, stress: 2, rep: -1 }, backfire: { morale: -2, stress: 4, rep: -3 } },
  { id: "focus_training", title: "Treino focado (físico/mental)", description: "Reduz stress e aumenta moral.", effects: { morale: 3, stress: -3 }, backfire: { morale: -1, stress: 2 } },
];

export const POST_RACE_INTERVIEWS = [
  {
    id: "elogio_equipe",
    text: "Elogiar a equipe publicamente",
    effects: { rep: 2, morale: 3, stress: -1 },
    backfire: { rep: -1, morale: -2, stress: 2 },
    desc: "Aumenta moral e reputação, mas pode soar forçado se a corrida foi ruim."
  },
  {
    id: "culpa_carro",
    text: "Culpar o carro publicamente",
    effects: { rep: -2, morale: -1, stress: -2 },
    backfire: { rep: -5, morale: -3, stress: 3 },
    desc: "Pode aliviar seu stress, mas prejudica sua imagem e relação com a equipe."
  },
  {
    id: "elogio_rival",
    text: "Elogiar um rival",
    effects: { rep: 2, morale: 1, stress: 0 },
    backfire: { rep: 0, morale: -1, stress: 1 },
    desc: "Demonstra esportividade, melhora reputação."
  },
  {
    id: "provoca_rival",
    text: "Provocar um rival",
    effects: { rep: 1, morale: 0, stress: 2 },
    backfire: { rep: -3, morale: -2, stress: 3 },
    desc: "Pode chamar atenção da mídia, mas arrisca sua imagem."
  },
  {
    id: "discurso_neutro",
    text: "Discurso neutro e profissional",
    effects: { rep: 1, morale: 0, stress: -1 },
    backfire: { rep: 0, morale: 0, stress: 0 },
    desc: "Seguro, mas pouco impacto."
  },
];

export const CAREER_EVENTS = [
  {
    id: "midseason_offer",
    title: "Oferta surpresa de equipe rival",
    description: "Uma equipe rival te oferece um contrato imediato. Você aceita?",
    options: [
      { text: "Aceitar oferta", effects: { rep: 5, morale: 10, teamChange: true } },
      { text: "Recusar e ser leal", effects: { rep: 2, morale: 5 } },
    ],
  },
  {
    id: "media_scandal",
    title: "Escândalo na mídia",
    description: "Uma polêmica sobre você viraliza. Como reage?",
    options: [
      { text: "Ignorar", effects: { rep: -3, stress: 5 } },
      { text: "Se explicar publicamente", effects: { rep: 1, stress: 2 } },
      { text: "Aproveitar a fama", effects: { rep: 3, morale: 2, stress: 4 } },
    ],
  },
  {
    id: "sponsor_choice",
    title: "Novo patrocinador",
    description: "Um patrocinador quer te associar a uma campanha ousada.",
    options: [
      { text: "Aceitar (ganha fama, mas arrisca reputação)", effects: { rep: -2, morale: 6 } },
      { text: "Recusar (joga seguro)", effects: { rep: 1, morale: 0 } },
    ],
  },
  {
    id: "training_camp",
    title: "Treinamento especial",
    description: "Convite para um campo de treinamento físico intenso.",
    options: [
      { text: "Participar", effects: { morale: 4, stress: -4, talent: 1 } },
      { text: "Recusar (descansar)", effects: { morale: 2, stress: -2 } },
    ],
  },
  {
    id: "team_order",
    title: "Ordem de equipe!",
    description: "Sua equipe pede para deixar seu companheiro passar para o campeonato. O que faz?",
    options: [
      { text: "Obedece a ordem", effects: { morale: -2, rep: 2, stress: 2, teamFavor: 3 } },
      { text: "Ignora e luta pela posição", effects: { morale: 3, rep: -2, stress: 3, teamFavor: -3 } },
    ],
  },
  {
    id: "media_training",
    title: "Treinamento de mídia",
    description: "Você é convidado para um curso de mídia. Participar pode melhorar sua imagem.",
    options: [
      { text: "Participar", effects: { rep: 3, stress: -1 } },
      { text: "Recusar", effects: { rep: -1, morale: 1 } },
    ],
  },
  {
    id: "simulator_offer",
    title: "Horas extras no simulador",
    description: "Equipe oferece horas extras no simulador antes da próxima corrida.",
    options: [
      { text: "Aceitar (cansaço, mas melhora forma)", effects: { morale: 1, stress: 2, talent: 1 } },
      { text: "Recusar (descansar)", effects: { morale: 2, stress: -2 } },
    ],
  },
  {
    id: "fan_event",
    title: "Evento com fãs",
    description: "Você é convidado para um evento com fãs durante o fim de semana de corrida.",
    options: [
      { text: "Comparecer", effects: { rep: 2, morale: 2, stress: 1 } },
      { text: "Recusar", effects: { rep: -2, morale: -1 } },
    ],
  },
];

export const RACE_EVENTS = [
  {
    id: "let_teammate_pass",
    title: "Ordem de equipe na corrida",
    description: "Seu engenheiro pede para deixar o companheiro passar. Você obedece?",
    options: [
      { text: "Deixar passar", effects: { morale: -2, rep: 2, teamFavor: 3 } },
      { text: "Ignorar ordem", effects: { morale: 2, rep: -2, teamFavor: -3 } },
    ],
  },
  {
    id: "pit_strategy",
    title: "Estratégia de pit-stop",
    description: "Choveu! Você quer antecipar o pit-stop para pneus intermediários?",
    options: [
      { text: "Parar agora", effects: { morale: 1, stress: -1, pace: 2 } },
      { text: "Ficar na pista", effects: { morale: -1, stress: 2, pace: -1 } },
    ],
  },
  {
    id: "defend_position",
    title: "Defender posição agressivamente?",
    description: "Você está sendo pressionado por um rival. Defende agressivamente?",
    options: [
      { text: "Defender forte", effects: { rep: 2, stress: 2, risk: 1 } },
      { text: "Jogar seguro", effects: { morale: 1, stress: -1 } },
    ],
  },
];
