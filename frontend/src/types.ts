export type Category = 'همه' | 'Frontend' | 'Backend' | 'Database' | 'Tools';
export type Technology = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<Category, 'همه'>;
  difficulty: number;
  icon: string;
  tags: string[];
  order: number;
};
