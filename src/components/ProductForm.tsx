'use client';

import { useState } from 'react';
import { Product, Category } from '@/types/product';
import ImageUpload from './ImageUpload';

const CATEGORIES: Category[] = ['トップス', 'ボトムス', 'アウター', 'ワンピース', 'その他'];

const EMPTY_FORM = {
  name: '',
  category: 'トップス' as Category,
  size: '',
  measurementMemo: '',
  conditionMemo: '',
  imageDataUrl: null as string | null,
  isPhotographed: false,
  isMeasured: false,
  isListed: false,
};

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductForm({ onAdd }: Props) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof typeof EMPTY_FORM>(key: K, val: (typeof EMPTY_FORM)[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('商品名を入力してください');
      return;
    }
    setError(null);

    const product: Product = {
      id: crypto.randomUUID(),
      ...form,
      name: form.name.trim(),
      createdAt: Date.now(),
    };
    onAdd(product);
    setForm(EMPTY_FORM);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-stone-200 p-5 space-y-4"
    >
      <h2 className="text-sm font-semibold text-stone-700">商品を追加</h2>

      {/* 商品名 */}
      <div>
        <label className="block text-xs font-medium text-stone-600 mb-1">
          商品名 <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          placeholder="例：ユニクロ フリースジャケット"
          className="w-full text-sm border border-stone-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300 placeholder:text-stone-300"
        />
      </div>

      {/* カテゴリ・サイズ */}
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs font-medium text-stone-600 mb-1">カテゴリ</label>
          <select
            value={form.category}
            onChange={(e) => set('category', e.target.value as Category)}
            className="w-full text-sm border border-stone-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300 bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-stone-600 mb-1">サイズ</label>
          <input
            type="text"
            value={form.size}
            onChange={(e) => set('size', e.target.value)}
            placeholder="例：M, L, 38"
            className="w-full text-sm border border-stone-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300 placeholder:text-stone-300"
          />
        </div>
      </div>

      {/* 採寸メモ */}
      <div>
        <label className="block text-xs font-medium text-stone-600 mb-1">採寸メモ</label>
        <textarea
          value={form.measurementMemo}
          onChange={(e) => set('measurementMemo', e.target.value)}
          placeholder={'例：肩幅42 身幅52 着丈68 袖丈61'}
          rows={2}
          className="w-full text-sm border border-stone-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none placeholder:text-stone-300"
        />
      </div>

      {/* 状態メモ */}
      <div>
        <label className="block text-xs font-medium text-stone-600 mb-1">状態メモ</label>
        <textarea
          value={form.conditionMemo}
          onChange={(e) => set('conditionMemo', e.target.value)}
          placeholder={'例：右袖に小さなシミあり、タグ有、毛玉なし'}
          rows={2}
          className="w-full text-sm border border-stone-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none placeholder:text-stone-300"
        />
      </div>

      {/* 準備チェック */}
      <div>
        <p className="text-xs font-medium text-stone-600 mb-2">準備状況</p>
        <div className="flex gap-4">
          {(
            [
              { key: 'isPhotographed', label: '撮影済み' },
              { key: 'isMeasured', label: '採寸済み' },
              { key: 'isListed', label: '出品済み' },
            ] as { key: keyof typeof EMPTY_FORM; label: string }[]
          ).map(({ key, label }) => (
            <label key={key} className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form[key] as boolean}
                onChange={(e) => set(key, e.target.checked)}
                className="w-3.5 h-3.5 accent-amber-500"
              />
              <span className="text-xs text-stone-600">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 画像アップロード */}
      <ImageUpload
        value={form.imageDataUrl}
        onChange={(url) => set('imageDataUrl', url)}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        type="submit"
        className="w-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg py-2.5 transition-colors"
      >
        登録する
      </button>
    </form>
  );
}
