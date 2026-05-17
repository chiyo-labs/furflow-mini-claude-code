export type Category = 'トップス' | 'ボトムス' | 'アウター' | 'ワンピース' | 'その他';

export interface Product {
  id: string;
  name: string;
  category: Category;
  size: string;
  measurementMemo: string;
  conditionMemo: string;
  imageDataUrl: string | null;
  isPhotographed: boolean;
  isMeasured: boolean;
  isListed: boolean;
  createdAt: number;
}
