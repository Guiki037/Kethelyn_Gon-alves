// Conteúdo e dados de contato centralizados.
// ⚠️ Substitua os campos marcados com "PREENCHER" antes de publicar.

export const site = {
  url: 'https://guiki037.github.io/kethelyn_gon-alves', // endereço do GitHub Pages; troque pelo domínio próprio quando tiver
  name: 'Kethelyn Gonçalves',
  role: 'Psicóloga',
  crp: 'CRP 00/000000', // PREENCHER: número do CRP (obrigatório em divulgação profissional)
  whatsappNumber: '5500000000000', // PREENCHER: DDI + DDD + número, só dígitos
  whatsappDisplay: '(00) 00000-0000', // PREENCHER
  email: 'contato@kethelyngoncalves.com.br', // PREENCHER
  instagram: 'https://www.instagram.com/', // PREENCHER
};

export const whatsappLink = (msg = 'Olá, Kethelyn! Gostaria de saber mais sobre a psicoterapia on-line.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { href: '#abordagem', label: 'Abordagem' },
  { href: '#temas', label: 'Temas' },
  { href: '#no-exterior', label: 'No exterior' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export const tagline = 'Quando a mente pede atenção, ouvir faz toda a diferença.';

export const manifesto =
  'A psicoterapia on-line é um espaço profissional, ético e confidencial para adolescentes e adultos que buscam compreender o que estão sentindo, organizar pensamentos e lidar melhor com desafios emocionais e comportamentais.';

export const manifestoSecond =
  'O processo é conduzido com responsabilidade técnica, respeito à singularidade de cada pessoa e sem julgamentos, rótulos ou fórmulas prontas.';

export const principles = [
  {
    title: 'Ética e sigilo',
    text: 'Tudo o que é dito nas sessões é protegido pelo sigilo profissional previsto no Código de Ética do Psicólogo. Você fala com segurança.',
    icon: 'lock',
  },
  {
    title: 'Responsabilidade técnica',
    text: 'Cada intervenção tem fundamento na ciência psicológica e é revista ao longo do processo, com clareza sobre o que está sendo trabalhado.',
    icon: 'compass',
  },
  {
    title: 'Singularidade',
    text: 'Não existe roteiro igual para todo mundo. O ritmo, os objetivos e a forma de conduzir são construídos a partir da sua história.',
    icon: 'leaf',
  },
  {
    title: 'Sem julgamentos ou rótulos',
    text: 'Um espaço para falar do que pesa sem medo de ser enquadrada(o). Aqui não há fórmulas prontas, há escuta.',
    icon: 'ear',
  },
];

export const topics = [
  { title: 'Ansiedade', figure: 'ansiedade', text: 'Preocupação constante, tensão e a sensação de que a mente não desliga.' },
  { title: 'Autoestima', figure: 'autoestima', text: 'A forma como você se enxerga, se cobra e se trata no dia a dia.' },
  { title: 'Relacionamentos', figure: 'relacionamentos', text: 'Vínculos afetivos, familiares e de amizade, e os conflitos que surgem neles.' },
  { title: 'Luto e perdas', figure: 'luto', text: 'Espaço para atravessar despedidas, rupturas e mudanças que doem.' },
  { title: 'Estresse e trabalho', figure: 'estresse', text: 'Sobrecarga, esgotamento e a dificuldade de equilibrar as demandas da rotina.' },
  { title: 'Transições de vida', figure: 'transicoes', text: 'Mudança de cidade, de carreira, de fase. Decisões que pedem clareza.' },
  { title: 'Adolescência', figure: 'adolescencia', text: 'Pressões escolares, descobertas, identidade e a relação com a família.' },
  { title: 'Regulação emocional', figure: 'regulacao', text: 'Entender emoções intensas e construir formas mais saudáveis de lidar com elas.' },
  { title: 'Vida no exterior', figure: 'oceano', text: 'Adaptação, saudade e recomeços de quem construiu a vida longe do Brasil.' },
];

export const steps = [
  {
    title: 'Primeiro contato',
    text: 'Você envia uma mensagem e conversamos sobre horários, valores e como o atendimento on-line funciona.',
  },
  {
    title: 'Sessão inicial',
    text: 'Um encontro para entender o que te traz, esclarecer dúvidas e combinar juntos os acordos do processo.',
  },
  {
    title: 'Encontros regulares',
    text: 'Sessões por videochamada, em plataforma segura, com frequência definida de acordo com a sua necessidade.',
  },
  {
    title: 'Revisão do caminho',
    text: 'Ao longo do processo, revisamos objetivos e avaliamos o que está fazendo sentido para você.',
  },
];

export const audiences = [
  {
    title: 'Adolescentes',
    text: 'Escuta para quem está atravessando mudanças, pressões escolares, conflitos e descobertas. O atendimento acontece com autorização dos responsáveis e cuidado com a privacidade do adolescente.',
  },
  {
    title: 'Adultos',
    text: 'Para quem deseja compreender as próprias emoções, rever padrões e lidar com desafios da vida pessoal, afetiva ou profissional.',
  },
];

export const faqs = [
  {
    q: 'A psicoterapia on-line é tão séria quanto a presencial?',
    a: 'Sim. O atendimento on-line é regulamentado pelo Conselho Federal de Psicologia e segue os mesmos princípios éticos e técnicos do atendimento presencial. O que muda é o lugar: você participa de onde se sentir à vontade.',
  },
  {
    q: 'O que eu preciso para participar das sessões?',
    a: 'Uma conexão de internet estável, um celular ou computador com câmera, fone de ouvido e um lugar reservado, onde você possa falar sem ser interrompida(o).',
  },
  {
    q: 'O que é falado nas sessões fica em sigilo?',
    a: 'Sim. O sigilo é um dever ético da psicóloga, previsto no Código de Ética Profissional do Psicólogo. As únicas exceções são as situações previstas no próprio código, que são explicadas a você logo no início.',
  },
  {
    q: 'Como funciona o atendimento para adolescentes?',
    a: 'Para menores de 18 anos, é necessária a autorização de pelo menos um responsável legal. Os responsáveis recebem apenas as informações necessárias para o cuidado, preservando o espaço de confiança do adolescente.',
  },
  {
    q: 'Moro fora do Brasil. Posso fazer terapia com você?',
    a: 'Sim. O atendimento é feito em português para brasileiros no Brasil e no exterior, com horários combinados de acordo com o seu fuso. A Kethelyn mora na Irlanda e atende brasileiros em diferentes países da Europa e de outros continentes.',
  },
  {
    q: 'Como faço para agendar?',
    a: 'Basta enviar uma mensagem pelo WhatsApp. Você recebe as informações sobre horários disponíveis, valores e o passo a passo para a primeira sessão.',
  },
];

// Seção "Brasileiros no exterior"
export const abroad = {
  title: 'Longe de casa, perto de quem entende.',
  lead:
    'Morar fora traz conquistas e também desafios que nem sempre cabem numa conversa com quem ficou. A Kethelyn vive hoje na Irlanda e conhece de perto o que é recomeçar em outro país. As sessões são em português, no seu idioma emocional, com horários que respeitam o seu fuso.',
  points: [
    { title: 'Na sua língua', text: 'Falar de sentimentos é mais fácil na língua em que você aprendeu a senti-los.' },
    { title: 'No seu fuso', text: 'Horários combinados de acordo com a sua rotina, na Europa ou em outros fusos.' },
    { title: 'Vivência compartilhada', text: 'Uma psicóloga que também mora fora e entende a rotina de quem vive entre dois mundos.' },
  ],
  themes: ['Adaptação cultural', 'Saudade e solidão', 'Distância da família', 'Recomeço profissional', 'Identidade entre dois países', 'Relacionamentos à distância'],
  cities: [
    { city: 'Dublin', tz: 'Europe/Dublin' },
    { city: 'Lisboa', tz: 'Europe/Lisbon' },
    { city: 'Paris', tz: 'Europe/Paris' },
    { city: 'Brasília', tz: 'America/Sao_Paulo' },
  ],
};
