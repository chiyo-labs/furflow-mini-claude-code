'use client';

import { Product } from '@/types/product';

interface CheckBadgeProps {
  checked: boolean;
  label: string;
  onClick: () => void;
}

function CheckBadge({ checked, label, onClick }: CheckBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs px-2 py-1 rounded-full transition-colors ${
        checked
          ? 'bg-green-100 text-green-700 hover:bg-green-200'
          : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
      }`}
    >
      {checked ? '✓ ' : ''}{label}
    </button>
  );
}

interface Props {
  product: Product;
  onUpdate: (id: string, patch: Partial<Product>) => void;
}

export default function ProductCard({ product, onUpdate }: Props) {
  const toggle = (field: 'isPhotographed' | 'isMeasured' | 'isListed') =>
    onUpdate(product.id, { [field]: !product[field] });

  const allDone = product.isPhotographed && product.isMeasured && product.isListed;

  return (
    <div
      className={`bg-white rounded-xl border border-stone-200 overflow-hidden transition-opacity ${
        allDone ? 'opacity-60' : ''
      }`}
    >
      {/* 画像エリア */}
      {product.imageDataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageDataUrl}
          alt={product.name}
          className="w-full h-40 object-cover"
        />
      ) : (
        <div className="w-full h-40 bg-stone-100 flex items-center justify-center">
          <span className="text-3xl text-stone-300">👕</span>
        </div>
      )}

      <div className="p-3 space-y-2.5">
        {/* 商品名・カテゴリ・サイズ */}
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-stone-800 leading-snug">{product.name}</p>
            {allDone && (
              <span className="shrink-0 text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                完了
              </span>
            )}
          </div>
          <div className="flex gap-1.5 mt-1 flex-wrap">
            <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">
              {product.category}
            </span>
            {product.size && (
              <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">
                {product.size}
              </span>
            )}
          </div>
        </div>

        {/* 採寸メモ */}
        {product.measurementMemo && (
          <div>
            <p className="text-xs text-stone-400 mb-0.5">採寸</p>
            <p className="text-xs text-stone-600 whitespace-pre-wrap">{product.measurementMemo}</p>
          </div>
        )}

        {/* 状態メモ */}
        {product.conditionMemo && (
          <div>
            <p className="text-xs text-stone-400 mb-0.5">状態</p>
            <p className="text-xs text-stone-600 whitespace-pre-wrap">{product.conditionMemo}</p>
          </div>
        )}

        {/* 準備チェック */}
        <div className="flex gap-1.5 flex-wrap pt-1 border-t border-stone-100">
          <CheckBadge
            checked={product.isPhotographed}
            label="撮影済み"
            onClick={() => toggle('isPhotographed')}
          />
          <CheckBadge
            checked={product.isMeasured}
            label="採寸済み"
            onClick={() => toggle('isMeasured')}
          />
          <CheckBadge
            checked={product.isListed}
            label="出品済み"
            onClick={() => toggle('isListed')}
          />
        </div>
      </div>
    </div>
  );
}
