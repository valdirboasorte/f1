
// Eventos que acontecem durante as corridas
export const BARALHO_EVENTOS = {
  entrevista: [
    { texto: "Você critica publicamente a direção de prova.", efeitos: { rep: -4, midia: +4, stress: +2 } },
    { texto: "Você elogia o trabalho da equipe ao vivo na TV.", efeitos: { equipe: +3, rep: +2 } },
    { texto: "Entrevista polêmica: cutuca um rival do grid.", efeitos: { rival: +1, rep: +1, midia: +3 } },
    { texto: "Resposta fria e profissional.", efeitos: { rep: +1, stress: -1 } },
  ],
  equipe: [
    { texto: "Chefe de equipe ordena jogo de equipe a favor do companheiro.", efeitos: { equipe: -3, moral: -2 } },
    { texto: "Atualização de aerodinâmica chega antes para você.", efeitos: { formaCarro: +2, equipe: +2 } },
    { texto: "Falha no pit-stop custa posições.", efeitos: { stress: +2, moral: -2 } },
    { texto: "Novo engenheiro de pista melhora comunicação.", efeitos: { equipe: +2, moral: +2 } },
  ],
  tecnica: [
    { texto: "Problema de câmbio durante a corrida.", efeitos: { dnf: 0.25, formaCarro: -2, stress: +1 } },
    { texto: "Pneus no ponto: ritmo de corrida melhora.", efeitos: { ritmo: +2 } },
    { texto: "Motor perde potência.", efeitos: { formaCarro: -3 } },
    { texto: "Chuva inesperada: seu talento em piso molhado aparece.", efeitos: { ritmo: +3 } },
  ],
  pessoal: [
    { texto: "Noite mal dormida.", efeitos: { stress: +2, foco: -1 } },
    { texto: "Sessão extra no simulador.", efeitos: { foco: +2, ritmo: +1 } },
    { texto: "Pressão da mídia nas redes sociais.", efeitos: { stress: +1, midia: +2 } },
    { texto: "Boa terapia esportiva.", efeitos: { stress: -2 } },
  ],
  intriga: [
    { texto: "Toque com rival em treino: clima azeda.", efeitos: { rival: +2, stress: +1 } },
    { texto: "Bate-boca na reunião de pilotos.", efeitos: { rep: -1, midia: +2 } },
    { texto: "Rival reconhece sua corrida e aperta a mão.", efeitos: { rep: +2, stress: -1 } },
    { texto: "Rumor de contrato com outra equipe.", efeitos: { mercado: +2, equipe: -1 } },
  ],
};

// Eventos de carreira (acontecem a cada 3 corridas)
export const EVENTOS_CARREIRA = [
  {
    id: "oferta_meio_temporada",
    titulo: "Oferta surpresa de equipe rival",
    descricao: "Uma equipe rival te oferece um contrato imediato. Você aceita?",
    opcoes: [
      { texto: "Aceitar oferta", efeitos: { rep: 5, moral: 10, mudancaEquipe: true } },
      { texto: "Recusar e ser leal", efeitos: { rep: 2, moral: 5 } },
    ],
  },
  {
    id: "escandalo_midia",
    titulo: "Escândalo na mídia",
    descricao: "Uma polêmica sobre você viraliza. Como reage?",
    opcoes: [
      { texto: "Ignorar", efeitos: { rep: -3, stress: 5 } },
      { texto: "Se explicar publicamente", efeitos: { rep: 1, stress: 2 } },
      { texto: "Aproveitar a fama", efeitos: { rep: 3, moral: 2, stress: 4 } },
    ],
  },
  {
    id: "escolha_patrocinador",
    titulo: "Novo patrocinador",
    descricao: "Um patrocinador quer te associar a uma campanha ousada.",
    opcoes: [
      { texto: "Aceitar (ganha fama, mas arrisca reputação)", efeitos: { rep: -2, moral: 6 } },
      { texto: "Recusar (joga seguro)", efeitos: { rep: 1, moral: 0 } },
    ],
  },
  {
    id: "campo_treinamento",
    titulo: "Treinamento especial",
    descricao: "Convite para um campo de treinamento físico intenso.",
    opcoes: [
      { texto: "Participar", efeitos: { moral: 4, stress: -4, talento: 1 } },
      { texto: "Recusar (descansar)", efeitos: { moral: 2, stress: -2 } },
    ],
  },
  {
    id: "ordem_equipe",
    titulo: "Ordem de equipe!",
    descricao: "Sua equipe pede para deixar seu companheiro passar para o campeonato. O que faz?",
    opcoes: [
      { texto: "Obedece a ordem", efeitos: { moral: -2, rep: 2, stress: 2, favorEquipe: 3 } },
      { texto: "Ignora e luta pela posição", efeitos: { moral: 3, rep: -2, stress: 3, favorEquipe: -3 } },
    ],
  },
];

// Eventos durante a corrida
export const EVENTOS_CORRIDA = [
  {
    id: "deixar_companheiro_passar",
    titulo: "Ordem de equipe na corrida",
    descricao: "Seu engenheiro pede para deixar o companheiro passar. Você obedece?",
    opcoes: [
      { texto: "Deixar passar", efeitos: { moral: -3, rep: 3, stress: 2 } },
      { texto: "Ignorar ordem", efeitos: { moral: 2, rep: -3, stress: 1 } },
    ],
  },
  {
    id: "estrategia_pit",
    titulo: "Estratégia de pit-stop",
    descricao: "Choveu! Você quer antecipar o pit-stop para pneus intermediários?",
    opcoes: [
      { texto: "Parar agora (arriscado)", efeitos: { moral: 1, stress: -1, ritmo: 3 } },
      { texto: "Ficar na pista (seguro)", efeitos: { moral: -1, stress: 1, ritmo: -2 } },
    ],
  },
  {
    id: "defender_posicao",
    titulo: "Defesa agressiva",
    descricao: "Você está sendo pressionado por um rival. Defende agressivamente?",
    opcoes: [
      { texto: "Defender com tudo", efeitos: { rep: 2, stress: 3, ritmo: 1 } },
      { texto: "Jogar seguro", efeitos: { moral: 1, stress: -2, ritmo: -1 } },
    ],
  },
  {
    id: "problema_tecnico",
    titulo: "Problema no carro",
    descricao: "Seu carro está com problemas. Como você reage?",
    opcoes: [
      { texto: "Forçar o carro", efeitos: { stress: 4, ritmo: -3, moral: -1 } },
      { texto: "Poupar o carro", efeitos: { stress: 1, ritmo: -1, moral: 1 } },
    ],
  },
  {
    id: "chance_ultrapassagem",
    titulo: "Oportunidade de ultrapassagem",
    descricao: "Há uma brecha arriscada para ultrapassar. Vai tentar?",
    opcoes: [
      { texto: "Tentar ultrapassagem", efeitos: { stress: 2, moral: 3, ritmo: 2 } },
      { texto: "Esperar momento melhor", efeitos: { stress: -1, moral: -1, ritmo: 0 } },
    ],
  },
];

// Opções pós-corrida
export const OPCOES_POS_CORRIDA = [
  { 
    id: "entrevista_elogiosa", 
    titulo: "Entrevista elogiando a equipe", 
    descricao: "Aumenta reputação e moral, reduz stress.", 
    efeitos: { rep: 3, moral: 4, stress: -2 }, 
    reverso: { rep: -2, moral: -1, stress: 2 } 
  },
  { 
    id: "provocar_rival", 
    titulo: "Provocar rival na mídia", 
    descricao: "Mais visibilidade, pode reduzir moral.", 
    efeitos: { rep: 2, moral: -2, stress: 3 }, 
    reverso: { rep: -4, moral: -3, stress: 4 } 
  },
  { 
    id: "simulador_extra", 
    titulo: "Sessão extra no simulador", 
    descricao: "Melhora forma e moral; reduz stress ligeiramente.", 
    efeitos: { moral: 2, stress: -1, formaCarro: 1 }, 
    reverso: { moral: -1, stress: 2, formaCarro: 0 } 
  },
  { 
    id: "festa_equipe", 
    titulo: "Festa com a equipe", 
    descricao: "Aumenta moral mas pode prejudicar reputação.", 
    efeitos: { moral: 5, stress: 2, rep: -1 }, 
    reverso: { moral: -2, stress: 4, rep: -3 } 
  },
  { 
    id: "treino_focado", 
    titulo: "Treino focado (físico/mental)", 
    descricao: "Reduz stress e aumenta moral.", 
    efeitos: { moral: 3, stress: -3 }, 
    reverso: { moral: -1, stress: 2 } 
  },
];

// Entrevistas pós-corrida
export const ENTREVISTAS_POS_CORRIDA = [
  {
    id: "elogio_equipe",
    texto: "Elogiar a equipe publicamente",
    efeitos: { rep: 2, moral: 3, stress: -1 },
    reverso: { rep: -1, moral: -2, stress: 2 },
    descricao: "Aumenta moral e reputação, mas pode soar forçado se a corrida foi ruim."
  },
  {
    id: "culpa_carro",
    texto: "Culpar o carro publicamente",
    efeitos: { rep: -2, moral: -1, stress: -2 },
    reverso: { rep: -5, moral: -3, stress: 3 },
    descricao: "Pode aliviar seu stress, mas prejudica sua imagem e relação com a equipe."
  },
  {
    id: "elogio_rival",
    texto: "Elogiar um rival",
    efeitos: { rep: 2, moral: 1, stress: 0 },
    reverso: { rep: 0, moral: -1, stress: 1 },
    descricao: "Demonstra esportividade, melhora reputação."
  },
  {
    id: "provoca_rival",
    texto: "Provocar um rival",
    efeitos: { rep: 1, moral: 0, stress: 2 },
    reverso: { rep: -3, moral: -2, stress: 3 },
    descricao: "Pode chamar atenção da mídia, mas arrisca sua imagem."
  },
  {
    id: "discurso_neutro",
    texto: "Discurso neutro e profissional",
    efeitos: { rep: 1, moral: 0, stress: -1 },
    reverso: { rep: 0, moral: 0, stress: 0 },
    descricao: "Seguro, mas pouco impacto."
  },
];
