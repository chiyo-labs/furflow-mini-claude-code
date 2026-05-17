'use client';

import { useRef, useState } from 'react';
import { compressImage } from '@/lib/imageUtils';

interface Props {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
}

export default function ImageUpload({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('画像ファイルを選択してください');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const dataUrl = await compressImage(file);
      onChange(dataUrl);
    } catch {
      setError('画像の処理に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-stone-600">商品画像</label>

      {value ? (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="商品画像プレビュー"
            className="w-full h-48 object-cover rounded-lg border border-stone-200"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-white text-stone-500 hover:text-red-500 rounded-full w-7 h-7 flex items-center justify-center shadow border border-stone-200 text-sm"
            aria-label="画像を削除"
          >
            ✕
          </button>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-stone-300 rounded-lg h-36 flex flex-col items-center justify-center cursor-pointer hover:border-amber-400 hover:bg-amber-50 transition-colors"
          onClick={() => inputRef.current?.click()}
        >
          {loading ? (
            <p className="text-xs text-stone-400">処理中...</p>
          ) : (
            <>
              <span className="text-2xl mb-1">📷</span>
              <p className="text-xs text-stone-500">タップして画像を選択</p>
              <p className="text-xs text-stone-400 mt-0.5">またはドラッグ＆ドロップ</p>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
