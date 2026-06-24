import React from 'react';
import { SlidersHorizontal, RefreshCw } from 'lucide-react';

interface FiltersProps {
  selectedBrand: string;
  setSelectedBrand: (brand: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedSize: number | null;
  setSelectedSize: (size: number | null) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onReset: () => void;
}

export default function Filters({
  selectedBrand,
  setSelectedBrand,
  selectedCategory,
  setSelectedCategory,
  selectedSize,
  setSelectedSize,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onReset,
}: FiltersProps) {
  const brands = ['Todos', 'Nike', 'Adidas', 'Jordan', 'Puma', 'Reebok', 'Under Armour'];
  const categories = ['Todos', 'Running', 'Basketball', 'Lifestyle', 'Training'];
  const sizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const val = Number(e.target.value);
    const newRange: [number, number] = [...priceRange];
    newRange[index] = val;
    setPriceRange(newRange);
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-sm font-bold tracking-tight text-neutral-800 dark:text-neutral-200">Filtros Avanzados</h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-[11px] font-bold text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Reiniciar
        </button>
      </div>

      {/* Brand Filters */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">Marca</label>
        <div className="flex flex-wrap gap-1.5">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                selectedBrand === brand
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/80 border border-transparent dark:border-neutral-800/40'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filters */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">Categoría de Calzado</label>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/80 border border-transparent dark:border-neutral-800/40'
              }`}
            >
              {cat === 'Todos' ? 'Todos' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">Talle disponible (EU)</label>
        <div className="grid grid-cols-5 gap-1.5">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(selectedSize === size ? null : size)}
              className={`py-2 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                selectedSize === size
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10'
                  : 'bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800/60 hover:bg-neutral-50 dark:hover:bg-neutral-800'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Rango de precio</label>
          <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-300">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="300"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-full accent-indigo-600 bg-neutral-100 dark:bg-neutral-950 h-1.5 rounded-full appearance-none cursor-pointer"
          />

          <div className="flex gap-2 items-center">
            <div className="flex-1">
              <span className="text-[10px] text-neutral-400 block mb-1">Mínimo</span>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400">$</span>
                <input
                  type="number"
                   value={priceRange[0]}
                  onChange={(e) => handlePriceChange(e, 0)}
                  className="w-full text-xs font-semibold border border-neutral-200 dark:border-neutral-800 pl-5 pr-2 py-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-950 focus:bg-white dark:focus:bg-neutral-900 dark:text-white"
                />
              </div>
            </div>
            <div className="flex-1">
              <span className="text-[10px] text-neutral-400 block mb-1">Máximo</span>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400">$</span>
                <input
                  type="number"
                   value={priceRange[1]}
                  onChange={(e) => handlePriceChange(e, 1)}
                  className="w-full text-xs font-semibold border border-neutral-200 dark:border-neutral-800 pl-5 pr-2 py-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-950 focus:bg-white dark:focus:bg-neutral-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sorting filters */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">Ordenar Por</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full text-xs font-bold bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 p-3 rounded-2xl focus:border-indigo-500 outline-none transition-all"
        >
          <option value="featured">Destacados SoleStyle</option>
          <option value="price-asc">Precio: de Menor a Mayor</option>
          <option value="price-desc">Precio: de Mayor a Menor</option>
          <option value="rating-desc">Calificación: los más valorados</option>
        </select>
      </div>
    </div>
  );
}
