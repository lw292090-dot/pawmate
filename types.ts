
export enum Gender {
  MALE = '公',
  FEMALE = '母'
}

export enum Species {
  DOG = '狗狗',
  CAT = '猫猫',
  OTHER = '小宠'
}

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: Gender;
  distance?: string;
  location?: string;
  images: string[];
  isVaccinated: boolean;
  isNeutered: boolean;
  isFriendly: boolean;
  about: string;
  weight?: string;
  height?: string;
  healthStatus?: string;
  requirements: string[];
  rescuer: {
    name: string;
    avatar: string;
    postedAt: string;
  };
  views?: number;
  favoritesCount?: number;
  status: 'searching' | 'adopted';
}

export interface ChatMessage {
  id: string;
  senderName: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isVerified?: boolean;
}

export interface Application {
  id: string;
  applicantName: string;
  avatar: string;
  matchPercentage: number;
  status: 'new' | 'chatting' | 'processed';
  appliedTime: string;
  tags: string[];
  quote: string;
}
