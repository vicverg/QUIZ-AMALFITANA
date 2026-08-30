export type StepType = 
  | 'welcome'
  | 'question'
  | 'break_validation'
  | 'mini_vsl_1'
  | 'social_proof'
  | 'loading_diagnostic'
  | 'offer';

export type BlockType = 'situation' | 'problem' | 'implication' | 'need';

export interface QuizOption {
  id: string;
  text: string;
  badge?: string;
  isHighlighted?: boolean;
  imageCardId?: number;
  subtitle?: string;
}

export interface QuizQuestion {
  id: number;
  questionNumber: number; // 1 to 23
  block: BlockType;
  blockTitle: string;
  title: string;
  subtitle?: string;
  imageId: number;
  imageAlt: string;
  imageFormat: '9:16' | '1:1' | '16:9';
  options: QuizOption[];
  isGrid?: boolean;
  hideImage?: boolean;
}

export interface SocialProofItem {
  id: number;
  name: string;
  age: number;
  location: string;
  result: string;
  timeframe: string;
  quote: string;
  imageId: number;
  verified: boolean;
  avatarSeed: string;
}

export interface BonusItem {
  id: number;
  title: string;
  subtitle: string;
  value: number;
  iconName: string;
  tag: string;
}

export interface PixelEvent {
  id: string;
  name: string;
  timestamp: string;
  payload: Record<string, any>;
}

export interface CustomerOrder {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  paymentMethod: 'pix' | 'credit_card' | 'boleto';
  coupon: string;
  discount: number;
  finalPrice: number;
}
