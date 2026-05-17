'use client';

import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Product } from '@/types/product';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

const STORAGE_KEY = 'furflow-products';

export default function FurFlowApp() {
  const [products, setProducts, mounted] = useLocalStorage<Product[]>(
    STORAGE_KEY,
    []
  );

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, patch: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const resetAll = () => {
    if (confirm('すべての商品を削除しますか？この操作は取り消せません。')) {
      setProducts([]);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-stone-400 text-sm">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-white border-b border-stone-200 px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-stone-800">FurFlow Mini</h1>
            <p className="text-xs text-stone-500 mt-0.5">古着出品前の準備管理ツール</p>
          </div>
          {products.length > 0 && (
            <button
              onClick={resetAll}
              className="text-xs text-stone-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded border border-stone-200 hover:border-red-300"
            >
              全リセット
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="lg:flex lg:gap-6">
          <aside className="lg:w-80 lg:shrink-0 mb-6 lg:mb-0">
            <ProductForm onAdd={addProduct} />
          </aside>

          <section className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-stone-600">
                登録商品
                <span className="ml-2 text-amber-600 font-bold">{products.length}</span>
                <span className="text-stone-400 font-normal"> 件</span>
              </h2>
            </div>
            <ProductList products={products} onUpdate={updateProduct} />
          </section>
        </div>
      </main>
    </div>
  );
}
