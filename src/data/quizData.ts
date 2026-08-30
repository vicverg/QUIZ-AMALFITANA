import { QuizQuestion, SocialProofItem, BonusItem } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==========================================
  // BLOCO 1: SITUAÇÃO (Perguntas 1 a 5)
  // ==========================================
  {
    id: 1,
    questionNumber: 1,
    block: 'situation',
    blockTitle: 'Bloco 1: Situação Atual',
    title: 'Você quer se sentir jovem, magra, linda e saudável?',
    subtitle: 'Seja sincera consigo mesma: este é o primeiro passo para o diagnóstico.',
    imageId: 2,
    imageAlt: 'Comparação 1 vs 2: Gordura abdominal localizada vs abdômen plano e tonificado',
    imageFormat: '16:9',
    options: [
      { id: 'q1_1', text: 'Sim, eu quero' },
      { id: 'q1_2', text: 'É uma das coisas que eu mais quero' },
      { id: 'q1_3', text: 'Sim, estou cansada de ver mulheres da minha idade parecerem mais jovens que eu' },
      { id: 'q1_4', text: 'Estou pronta para começar a mudar AGORA', isHighlighted: true }
    ]
  },
  {
    id: 2,
    questionNumber: 2,
    block: 'situation',
    blockTitle: 'Bloco 1: Situação Atual',
    title: 'Qual sua idade?',
    subtitle: 'A faixa etária define a taxa hormonal de resposta metabólica.',
    imageId: 3, // Group cards 3, 4, 5, 6
    imageAlt: '4 cards com fotos de mulheres bonitas em cada faixa etária',
    imageFormat: '1:1',
    isGrid: true,
    options: [
      { id: 'q2_1', text: '24 a 34 anos', imageCardId: 3, subtitle: 'Metabolismo Inicial' },
      { id: 'q2_2', text: '35 a 44 anos', imageCardId: 4, subtitle: 'Início da Queda' },
      { id: 'q2_3', text: '45 a 54 anos', imageCardId: 5, subtitle: 'Resistência ao Cortisol' },
      { id: 'q2_4', text: '55 a 60+ anos', imageCardId: 6, subtitle: 'Bloqueio Receptores' }
    ]
  },
  {
    id: 3,
    questionNumber: 3,
    block: 'situation',
    blockTitle: 'Bloco 1: Situação Atual',
    title: 'Você acredita que como seu corpo é hoje afeta como seu marido te deseja e até na sua credibilidade com outras pessoas?',
    subtitle: 'Nossa autoimagem reflete diretamente em todas as nossas relações.',
    imageId: 7,
    imageAlt: 'Homem de braços cruzados em primeiro plano e mulher no sofá reflexiva com balança e fita métrica',
    imageFormat: '16:9',
    options: [
      { id: 'q3_1', text: 'Sim, meu marido não me olha como olhava na época do namoro' },
      { id: 'q3_2', text: 'Sim, pessoas magras e bonitas recebem mais atenção que eu' },
      { id: 'q3_3', text: 'Nunca parei para pensar, mas queria voltar a ser como eu era antes' },
      { id: 'q3_4', text: 'Já estou cansada de ser invisível na minha própria casa' }
    ]
  },
  {
    id: 4,
    questionNumber: 4,
    block: 'situation',
    blockTitle: 'Bloco 1: Situação Atual',
    title: 'Você acha que seu corpo atual serve de exemplo para seus filhos ou netos?',
    subtitle: 'Como as pessoas que você mais ama enxergam a sua vitalidade?',
    imageId: 8,
    imageAlt: 'Mulher reflexiva e frustrada sentada no chão ao lado da balança e fita métrica',
    imageFormat: '16:9',
    options: [
      { id: 'q4_1', text: 'Não, e isso me deixa triste' },
      { id: 'q4_2', text: 'Eu era, mas hoje não tenho mais certeza' },
      { id: 'q4_3', text: 'Nem quem eu amo me vê como eu gostaria' },
      { id: 'q4_4', text: 'Sinto medo de ser motivo de vergonha para minha família ou meu marido' }
    ]
  },
  {
    id: 5,
    questionNumber: 5,
    block: 'situation',
    blockTitle: 'Bloco 1: Situação Atual',
    title: 'Você já tentou resolver esse problema antes?',
    subtitle: 'Entender suas tentativas anteriores ajuda a identificar por que falharam.',
    imageId: 9,
    imageAlt: 'Mulher 40-45 anos no chão cercada de produtos de dieta, expressão cansada mas determinada',
    imageFormat: '9:16',
    options: [
      { id: 'q5_1', text: 'Já tentei várias vezes, mas nunca funcionou' },
      { id: 'q5_2', text: 'Nunca tentei, mas dessa vez vou mudar as coisas' },
      { id: 'q5_3', text: 'Tentei várias dietas malucas, mas nunca funcionam' },
      { id: 'q5_4', text: 'Já consegui perder peso, mas sempre volto a ganhar de novo' }
    ]
  },

  // ==========================================
  // BLOCO 2: PROBLEMA (Perguntas 6 a 11)
  // ==========================================
  {
    id: 6,
    questionNumber: 6,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Você entende que o cortisol, o hormônio do estresse, pode afetar seu emagrecimento?',
    subtitle: 'A ciência comprovou que o cortisol elevado paralisa a queima de gordura.',
    imageId: 11,
    imageAlt: 'Infográfico de glândula adrenal + molécula de cortisol + células de gordura',
    imageFormat: '9:16',
    options: [
      { id: 'q6_1', text: 'Sim, eu já sabia disso' },
      { id: 'q6_2', text: 'Não, mas faz todo sentido' },
      { id: 'q6_3', text: 'Sempre desconfiei, mas ninguém me explicou' },
      { id: 'q6_4', text: 'Acho que isso explica muita coisa na minha vida' }
    ]
  },
  {
    id: 7,
    questionNumber: 7,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Você já sentiu que em momentos de alto nível de estresse na sua vida você ganhou mais peso, principalmente na região do rosto, pescoço (papada) e na barriga?',
    subtitle: 'Estes 3 locais são os receptores primários do cortisol.',
    imageId: 12,
    imageAlt: 'Mulher 40-45 anos estressada com destaque visual em barriga, rosto e pescoço em vermelho',
    imageFormat: '9:16',
    options: [
      { id: 'q7_1', text: 'Sim, e isso me incomoda muito' },
      { id: 'q7_2', text: 'Sim, quanto mais me estresso, mais eu engordo' },
      { id: 'q7_3', text: 'Depois para perder, são os lugares mais difíceis' },
      { id: 'q7_4', text: 'Não tinha percebido, mas parando para pensar é verdade' }
    ]
  },
  {
    id: 8,
    questionNumber: 8,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Você acha que sua rotina te deixa muito estressada, fazendo subir seu nível de cortisol?',
    subtitle: 'A sobrecarga diária esgota suas glândulas adrenais.',
    imageId: 13,
    imageAlt: 'Mulher 40-45 anos multitarefa (celular, documentos, bolsa), expressão exausta',
    imageFormat: '9:16',
    options: [
      { id: 'q8_1', text: 'Sim, me sinto muito sobrecarregada e por isso não cuido do meu corpo' },
      { id: 'q8_2', text: 'Cuido de tudo para minha família e esqueço de mim' },
      { id: 'q8_3', text: 'Não tenho tempo para cuidar de mim e desconto na comida' },
      { id: 'q8_4', text: 'O estresse está afetando todas as áreas da minha vida, inclusive no meu corpo' }
    ]
  },
  {
    id: 9,
    questionNumber: 9,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Você já acordou depois de uma semana estressante se sentindo inchada, pesada e sem ânimo?',
    subtitle: 'O cortisol bloqueia a retenção hídrica correta e esgota a dopamina matinal.',
    imageId: 14,
    imageAlt: 'Mulher 40-45 anos sentada na cama, expressão exausta com olheiras segurando barriga inchada',
    imageFormat: '9:16',
    options: [
      { id: 'q9_1', text: 'Sim, eu sempre sinto isso' },
      { id: 'q9_2', text: 'Quanto mais o tempo passa, mais eu me sinto assim' },
      { id: 'q9_3', text: 'Às vezes nem quero levantar da cama' },
      { id: 'q9_4', text: 'Sim, eu odeio esse sentimento' }
    ]
  },
  {
    id: 10,
    questionNumber: 10,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Você acha que, se seu corpo seguir engordando e envelhecendo no ritmo atual, você vai ter uma maturidade saudável e sem doenças graves?',
    subtitle: 'A inflamação crônica do cortisol acelera em 3x o envelhecimento celular.',
    imageId: 15,
    imageAlt: 'Mulher 50-55 anos olhando horizonte, expressão preocupada ao pôr do sol',
    imageFormat: '9:16',
    options: [
      { id: 'q10_1', text: 'Não. Tenho medo de não ver meus netos crescerem' },
      { id: 'q10_2', text: 'O estresse me faz só pensar no agora, estou esquecendo do meu futuro' },
      { id: 'q10_3', text: 'Tenho medo de ficar doente e dar trabalho para minha família' },
      { id: 'q10_4', text: 'Quero chegar aos 70 bonita e com saúde' }
    ]
  },
  {
    id: 11,
    questionNumber: 11,
    block: 'problem',
    blockTitle: 'Bloco 2: Diagnóstico do Cortisol',
    title: 'Várias vezes durante o dia sinto vontade de comer doces ou algo muito saboroso, quase no automático?',
    subtitle: 'O pico de cortisol exige glicose rápida como sinal falso de perigo.',
    imageId: 16,
    imageAlt: 'Mulher 40-45 anos em frente à geladeira aberta à noite, luz azulada com doce e culpa',
    imageFormat: '9:16',
    options: [
      { id: 'q11_1', text: 'Sim, às vezes nem quero, mas acabo comendo várias besteiras ao longo do dia' },
      { id: 'q11_2', text: 'Eu amo doces, chocolate, salgadinhos…' },
      { id: 'q11_3', text: 'Não lembro, mas devo fazer isso sem perceber' },
      { id: 'q11_4', text: 'Não gosto muito de doces, mas faço isso com salgados' }
    ]
  },

  // ==========================================
  // BLOCO 3: IMPLICAÇÃO (Perguntas 12 a 17)
  // ==========================================
  {
    id: 12,
    questionNumber: 12,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Você já se perguntou por que as modelos italianas são bonitas e magras mesmo depois dos 60?',
    subtitle: 'Na Costa Amalfitana, mulheres de 50+ desfilam com pele firme e cintura fina.',
    imageId: 18,
    imageAlt: 'Mulher italiana elegante 55-60 anos na Costa Amalfitana com vestido leve e vilas ao fundo',
    imageFormat: '9:16',
    options: [
      { id: 'q12_1', text: 'Nunca pensei, mas elas realmente são lindas' },
      { id: 'q12_2', text: 'O cortisol delas deve ser baixíssimo' },
      { id: 'q12_3', text: 'Eu queria ser como elas' },
      { id: 'q12_4', text: 'Quero saber o segredo' }
    ]
  },
  {
    id: 13,
    questionNumber: 13,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Muitas delas nunca fizeram plásticas, menos de 7% são causas genéticas, e mesmo assim as mulheres amalfitanas têm um corpo perfeito e não engordam ou envelhecem como as brasileiras — mesmo comendo massas, queijos e comidas calóricas. Você quer entender como isso acontece?',
    subtitle: 'Não é restrição calórica, é sinalização metabólica natural.',
    imageId: 19,
    imageAlt: 'Split screen: mulher brasileira 50 anos (envelhecimento precoce) vs mulher italiana 60 anos radiante',
    imageFormat: '9:16',
    hideImage: true,
    options: [
      { id: 'q13_1', text: 'Quero muito' },
      { id: 'q13_2', text: 'Quero o segredo delas ainda hoje' },
      { id: 'q13_3', text: 'Estou pronta para aplicar esse segredo' },
      { id: 'q13_4', text: 'Estou pronta para transformar meu corpo' }
    ]
  },
  {
    id: 14,
    questionNumber: 14,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Depois de muito estudo e viagens para a Europa, me deparei com um estudo da Universidade de Roma que descobriu: o maior motivo da maioria das modelos italianas virem da Costa Amalfitana, das mulheres lá serem lindas, magras e a longevidade ser muito maior que o normal — mesmo comendo queijos, massas, vinho e sorvetes — é a dieta amalfitana, rica em vários nutrientes que baixam o cortisol a quase zero. Você quer ter acesso a essa dieta?',
    subtitle: 'Comprovado clinicamente por pesquisadores da Universidade de Roma.',
    imageId: 20,
    imageAlt: 'Universidade de Roma + moléculas de cortisol + ativos da dieta mediterrânea',
    imageFormat: '9:16',
    hideImage: true,
    options: [
      { id: 'q14_1', text: 'Sim, quero isso para ontem' },
      { id: 'q14_2', text: 'Quero agora' },
      { id: 'q14_3', text: 'Agora vou mudar meu corpo' },
      { id: 'q14_4', text: 'A mudança começa hoje' }
    ]
  },
  {
    id: 15,
    questionNumber: 15,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Qual resultado você espera ter com o método?',
    subtitle: 'Defina sua meta de emagrecimento para calibração da fórmula.',
    imageId: 21,
    imageAlt: 'Split screen antes/depois mulher 45-50 anos, +5kg vs -5kg com fita métrica',
    imageFormat: '9:16',
    options: [
      { id: 'q15_1', text: '5 kg em 3 semanas', isHighlighted: true, badge: 'Mais Escolhido' },
      { id: 'q15_2', text: '3 kg em 4 semanas' },
      { id: 'q15_3', text: '2 kg em 3 semanas' },
      { id: 'q15_4', text: '6 kg em 3 semanas' }
    ]
  },
  {
    id: 16,
    questionNumber: 16,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Se você continuar como está hoje, como você acha que vai se sentir daqui a 1 ano?',
    subtitle: 'O tempo não para. A inação cobra um preço alto.',
    imageId: 22,
    imageAlt: 'Mulher 50-55 anos olhando espelho com arrependimento e mãos no rosto',
    imageFormat: '9:16',
    options: [
      { id: 'q16_1', text: 'Ainda mais frustrada e invisível' },
      { id: 'q16_2', text: 'Com medo de ter perdido minha última chance' },
      { id: 'q16_3', text: 'Arrependida por não ter agido antes' },
      { id: 'q16_4', text: 'Exausta de tentar e falhar sozinha' }
    ]
  },
  {
    id: 17,
    questionNumber: 17,
    block: 'implication',
    blockTitle: 'Bloco 3: O Segredo Italiano',
    title: 'Como seu corpo atual afeta sua confiança no quarto e na sua relação com seu marido?',
    subtitle: 'A intimidade é um dos primeiros pilares a sofrer quando a autoestima cai.',
    imageId: 23,
    imageAlt: 'Mulher 45-50 anos sentada na cama coberta parcialmente com expressão de insegurança',
    imageFormat: '9:16',
    options: [
      { id: 'q17_1', text: 'Evito me olhar no espelho durante a intimidade' },
      { id: 'q17_2', text: 'Sinto que ele perdeu o desejo por mim' },
      { id: 'q17_3', text: 'Me comparo com mulheres mais jovens o tempo todo' },
      { id: 'q17_4', text: 'Tenho medo de que ele procure isso em outro lugar' }
    ]
  },

  // ==========================================
  // BLOCO 4: NECESSIDADE (Perguntas 18 a 23)
  // ==========================================
  {
    id: 18,
    questionNumber: 18,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'Você concorda que reconquistar seu corpo, saúde e autoestima é sua prioridade máxima hoje?',
    subtitle: 'Sem saúde e autoestima, nada mais se sustenta.',
    imageId: 27,
    imageAlt: 'Mulher 45-50 anos em pose de poder com mãos na cintura e sorriso confiante',
    imageFormat: '9:16',
    options: [
      { id: 'q18_1', text: 'Sim, é minha prioridade número 1' },
      { id: 'q18_2', text: 'Sim, não posso mais adiar isso' },
      { id: 'q18_3', text: 'Sim, estou comprometida com essa mudança' },
      { id: 'q18_4', text: 'Sim, quero me sentir poderosa de novo' }
    ]
  },
  {
    id: 19,
    questionNumber: 19,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'Se você tivesse uma solução comprovada, segura e natural, você começaria hoje?',
    subtitle: 'A janela de oportunidade para desbloqueio metabólico está aberta.',
    imageId: 28,
    imageAlt: 'Mulher 45-50 anos com expressão decidida, punho cerrado e olhar focado',
    imageFormat: '9:16',
    options: [
      { id: 'q19_1', text: 'Sim, sem pensar duas vezes' },
      { id: 'q19_2', text: 'Sim, já estou cansada de esperar' },
      { id: 'q19_3', text: 'Sim, quero resultados rápidos e definitivos' },
      { id: 'q19_4', text: 'Sim, essa é minha última tentativa' }
    ]
  },
  {
    id: 20,
    questionNumber: 20,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'Quanto você já gastou em dietas, suplementos e tratamentos que não funcionaram?',
    subtitle: 'A indústria tradicional lucra com o seu efeito sanfona.',
    imageId: 29,
    imageAlt: 'Mulher 45-50 anos no chão cercada de recibos e produtos vazios com arrependimento',
    imageFormat: '9:16',
    options: [
      { id: 'q20_1', text: 'Mais de R$ 2.000' },
      { id: 'q20_2', text: 'Entre R$ 1.000 e R$ 2.000' },
      { id: 'q20_3', text: 'Entre R$ 500 e R$ 1.000' },
      { id: 'q20_4', text: 'Menos de R$ 500, mas estou disposta a investir agora' }
    ]
  },
  {
    id: 21,
    questionNumber: 21,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'O que mais te impediu de emagrecer até hoje?',
    subtitle: 'Identificar a barreira principal permite desativá-la de vez.',
    imageId: 30,
    imageAlt: 'Mulher 45-50 anos com ícones flutuantes de relógio, hambúrguer, bateria e balança',
    imageFormat: '9:16',
    options: [
      { id: 'q21_1', text: 'Falta de tempo e rotina sobrecarregada' },
      { id: 'q21_2', text: 'Metabolismo lento que não responde a nada' },
      { id: 'q21_3', text: 'Vontade incontrolável de comer doces e carboidratos' },
      { id: 'q21_4', text: 'Cansaço extremo e falta de energia' }
    ]
  },
  {
    id: 22,
    questionNumber: 22,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'Você está disposta a seguir um protocolo simples, natural e personalizado que já funcionou para milhares de mulheres?',
    subtitle: 'Apenas 2 minutos pela manhã para ativar o modo de queima profunda.',
    imageId: 31,
    imageAlt: 'Mulher 45-50 anos assinando documento com expressão determinada',
    imageFormat: '9:16',
    options: [
      { id: 'q22_1', text: 'Sim, estou 100% comprometida' },
      { id: 'q22_2', text: 'Sim, quero isso mais do que qualquer coisa' },
      { id: 'q22_3', text: 'Sim, essa é minha chance de virar o jogo' },
      { id: 'q22_4', text: 'Sim, não vou deixar essa oportunidade passar' }
    ]
  },
  {
    id: 23,
    questionNumber: 23,
    block: 'need',
    blockTitle: 'Bloco 4: Compromisso e Decisão',
    title: 'Parabéns! Suas respostas foram idênticas às das pacientes com os maiores resultados. Caso você seja uma de nossas pacientes modelo, quanto de desconto você acharia justo receber? Escolha um dos cupons:',
    subtitle: 'Seu cupom será aplicado automaticamente no protocolo personalizado.',
    imageId: 32,
    imageAlt: 'Mulher 45-50 anos sorrindo, segurando cartão dourado MODELO 35% OFF com confetes',
    imageFormat: '9:16',
    options: [
      { id: 'q23_1', text: 'MODELO 10%' },
      { id: 'q23_2', text: 'MODELO 15%' },
      { id: 'q23_3', text: 'MODELO 20%' },
      { id: 'q23_4', text: 'MODELO 35%', isHighlighted: true, badge: 'MAIS ESCOLHIDO' }
    ]
  }
];

export const SOCIAL_PROOF_ITEMS: SocialProofItem[] = [
  {
    id: 1,
    name: 'Maria Silveira',
    age: 47,
    location: 'São Paulo, SP',
    result: '-7,4 kg eliminados',
    timeframe: '4 semanas',
    quote: 'Perdi 7 kg em 4 semanas! Minhas calças que não fechavam há 3 anos voltaram a servir com folga. Me sinto viva de novo!',
    imageId: 24,
    verified: true,
    avatarSeed: 'maria'
  },
  {
    id: 2,
    name: 'Carla Mendonça',
    age: 52,
    location: 'Curitiba, PR',
    result: '-6,1 kg eliminados',
    timeframe: '3 semanas',
    quote: 'Meu marido voltou a me olhar como antes! Ele me elogiou espontaneamente no jantar, coisa que não fazia há mais de 10 anos.',
    imageId: 25,
    verified: true,
    avatarSeed: 'carla'
  },
  {
    id: 3,
    name: 'Helena Duarte',
    age: 58,
    location: 'Belo Horizonte, MG',
    result: '-8,2 kg eliminados',
    timeframe: '5 semanas',
    quote: 'Meus netos dizem que pareço 10 anos mais jovem! O inchaço no rosto e na papada sumiu por completo. Incrível!',
    imageId: 26,
    verified: true,
    avatarSeed: 'helena'
  }
];

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: 1,
    title: 'Guia Detox Amalfitano (7 dias)',
    subtitle: 'Cardápio anti-cortisol baseado nos ingredientes da Costa Amalfitana para desinchar nos primeiros 7 dias.',
    value: 97,
    iconName: 'Salad',
    tag: 'GRÁTIS HOJE'
  },
  {
    id: 2,
    title: 'Protocolo de Sono Reparador',
    subtitle: 'Técnica simples de 5 minutos antes de deitar para zerar o cortisol noturno e acelerar a queima enquanto você dorme.',
    value: 67,
    iconName: 'Moon',
    tag: 'GRÁTIS HOJE'
  },
  {
    id: 3,
    title: 'Acesso VIP ao Grupo de Acompanhamento',
    subtitle: 'Comunidade exclusiva com nutricionistas e milhares de mulheres na mesma jornada para suporte diário.',
    value: 147,
    iconName: 'Users',
    tag: 'GRÁTIS HOJE'
  }
];

export const MINI_VSL_1_SCRIPT = `Parabéns por chegar até aqui. O que você vai ouvir nos próximos 90 segundos pode mudar completamente como você enxerga seu corpo.

Primeiro, quero te parabenizar: suas respostas foram idênticas às de milhares de mulheres que já destravaram o metabolismo com o Protocolo Lipo Amalfitana.

Agora, deixa eu te explicar algo que ninguém nunca te contou: existe um 'Modo Armazenamento' e um 'Modo Queima Profunda' no seu corpo. Quando seu cortisol está alto — por estresse, rotina sobrecarregada, falta de sono — seu corpo entra no Modo Armazenamento. Ele entende que está em perigo e começa a estocar gordura, principalmente na barriga, rosto e coxas.

É como se seu metabolismo fosse um carro: você pode pisar no acelerador (fazer dieta, exercitar), mas se o freio de mão (cortisol alto) estiver puxado, o carro não sai do lugar.

A Lipo Amalfitana é um ativador biológico natural inspirado em ingredientes da Costa Amalfitana que desentope os receptores de gordura celular e força seu corpo a entrar no Modo Queima Profunda — sem dietas restritivas, sem passar fome.

Mas antes de te mostrar como acessar isso, preciso que você responda às próximas perguntas para que o sistema calibre a dosagem ideal do seu protocolo personalizado.`;

export const MINI_VSL_2_SCRIPT = `Se você chegou até aqui, é porque seu corpo está pedindo socorro. E a boa notícia é: a solução existe, é natural e está ao seu alcance agora.

Apresento a você a Lipo Amalfitana: o único ativador biológico do mercado que desentope os receptores de gordura celular e força seu metabolismo a entrar no Modo Queima Profunda — mesmo que você tenha tentado tudo antes.

Como funciona? Três ingredientes-chave da Costa Amalfitana atuam em sinergia para baixar seu cortisol, reativar receptores β-adrenérgicos e acelerar a lipólise em áreas críticas como abdômen, coxas e rosto.

Resultados reais: mulheres de 35 a 60 anos eliminando de 3 a 7 kg em 3-4 semanas, sem dietas restritivas, sem academia, sem passar fome.

Oferta exclusiva hoje: de R$ 297 por apenas R$ 193 (35% OFF) + 3 bônus exclusivos:
1. Guia Detox Amalfitano (7 dias)
2. Protocolo de Sono Reparador
3. Acesso ao grupo VIP de acompanhamento

Garantia de 30 dias: se você não ver resultados, devolvemos 100% do seu dinheiro.

Mas atenção: devido à alta demanda, restam apenas 47 unidades com esse desconto. Clique no botão abaixo e garanta seu protocolo agora.`;
