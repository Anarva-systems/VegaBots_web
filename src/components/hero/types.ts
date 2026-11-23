export type Role = 'center' | 'left' | 'right' | 'back';

export interface BotItem {
  id: string;
  name: string;
  roleTitle: string;
  description: string;
  ghostText: string;
  src: string;
  bg: string;
  panel: string;
}
