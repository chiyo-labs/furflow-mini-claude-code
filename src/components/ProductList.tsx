'use client';

import { Product } from '@/types/product';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  onUpdate: (id: string, patch: Partial<Product>) => void;
}

export default function ProductList({ products, onUpdate }: Props) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="text-4xl mb-3">👚</span>
        <p className="text-sm text-stone-500">まだ商品が登録されていません</p>
        <p className="text-xs text-stone-400 mt-1">左のフォームから商品を追加してください</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
