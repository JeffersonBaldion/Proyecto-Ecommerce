import { useState, useMemo, useEffect } from 'react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import store, { useAppSelector, useAppDispatch } from './store';
import { setDarkMode, setAuthModalOpen, setAuthModalTab } from './store/slices/uiSlice';
import Navbar from './components/Navbar';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import ToastContainer from './components/ToastContainer';
import { productsApi } from './api/productsApi';
import { Sparkles, Trophy, ShoppingBag, Flame, TrendingUp, RotateCcw } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 60000, // Keep data fresh in cache for 1 minute
    },
  },
});

function HomePage() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector(state => state.ui.darkMode);

  // Filter and Sorting state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);
  const [sortBy, setSortBy] = useState('featured');

  // Selected Shoe for Detail Modal view
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  
  // Checkout Dialog Controller
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Sync dark class on body mount
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Fetch products with React Query! This automatically handles simulated latency, state management and cache!
  const queryParams = useMemo(() => ({
    brand: selectedBrand,
    category: selectedCategory,
    search: searchQuery,
    size: selectedSize || undefined,
    priceRange,
  }), [selectedBrand, selectedCategory, searchQuery, selectedSize, priceRange]);

  const { data: rawProducts = [], isLoading, isRefetching } = useQuery({
    queryKey: ['products', queryParams],
    queryFn: () => productsApi.getProducts(queryParams),
  });

  // Client-side sorting logic based on selection
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...rawProducts];

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'featured') {
      // Featured first, then rest
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [rawProducts, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('Todos');
    setSelectedCategory('Todos');
    setSelectedSize(null);
    setPriceRange([0, 300]);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col transition-colors duration-300">
      
      {/* Decorative top promotional ticker */}
      <div className="bg-neutral-900 dark:bg-indigo-950 text-neutral-100 text-[10px] sm:text-[11px] font-bold py-2 px-4 flex justify-center items-center gap-1.5 uppercase tracking-wide">
        <Sparkles className="w-3 h-3 text-amber-400" />
        <span>Oferta Especial: ¡Usa el cupón <strong className="text-amber-400 px-1 font-mono">SOLEVIP</strong> para un 15% de descuento en tu calzado! Envíos gratis</span>
      </div>

      {/* Reusable Navbar */}
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Ambient Hero Banner (Talon/Display focused) */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-r from-indigo-900 via-indigo-950 to-neutral-950 text-white p-8 md:p-12 overflow-hidden shadow-xl border border-indigo-900/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600 rounded-full blur-3xl opacity-35 -translate-y-20 translate-x-20" />
          <div className="relative z-10 max-w-lg text-left space-y-4">
            <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-indigo-400 bg-indigo-900/30 border border-indigo-700/20 px-3 py-1 rounded-full w-fit">
              <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              Temporada Deportiva 2026
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none font-display">
              Eleva tus Límites en Cada Paso
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm font-medium">
              Explora nuestra colección curada de calzado deportivo de alto desempeño. Marcas líderes mundiales combinadas con ingeniería ergonómica.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-[11px] font-mono text-neutral-400">
              <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-amber-500" /> Calidad de alto nivel certificada</span>
              <span className="flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5 text-indigo-400" /> Rendimiento de suela reactiva</span>
            </div>
          </div>
        </div>

        {/* Catalog Section layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Sidebar Filters */}
          <aside className="lg:col-span-3">
            <Filters
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onReset={handleResetFilters}
            />
          </aside>

          {/* RIGHT COLUMN: Products Grid */}
          <section className="lg:col-span-9 space-y-6">
            
            {/* Catalog Info and Indicator Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-4 text-left">
              <div>
                <h2 className="text-lg font-black tracking-tight text-neutral-900 dark:text-white font-display">
                  Catálogo Principal
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5 font-medium">
                  Resultados encontrados: <span className="font-bold text-indigo-600 dark:text-indigo-400">{filteredAndSortedProducts.length} pares</span>
                </p>
              </div>

              {/* Quick statistics row */}
              <div className="flex gap-4 text-xs font-semibold text-neutral-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                  <span>Envíos Asegurados</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Devolución Garantizada</span>
                </div>
              </div>
            </div>

            {/* Simulated Query Progress Bar */}
            {(isLoading || isRefetching) && (
              <div className="w-full bg-neutral-250 dark:bg-neutral-850 h-1 overflow-hidden rounded-full">
                <div className="bg-indigo-600 h-full animate-[shimmer_1.5s_infinite]" style={{ width: '45%' }} />
              </div>
            )}

            {/* Catalog Products rendering */}
            {isLoading ? (
              /* Beautiful Pulse Skeletons */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-100 dark:border-neutral-850 p-5 space-y-4 animate-pulse relative h-[420px] flex flex-col justify-between"
                  >
                    <div className="bg-neutral-100 dark:bg-neutral-950 aspect-square rounded-2xl w-full" />
                    <div className="space-y-2">
                      <div className="h-4 bg-neutral-100 dark:bg-neutral-950 rounded w-1/3" />
                      <div className="h-5 bg-neutral-100 dark:bg-neutral-950 rounded w-4/5" />
                      <div className="h-4 bg-neutral-100 dark:bg-neutral-950 rounded w-2/5" />
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <div className="h-6 bg-neutral-100 dark:bg-neutral-950 rounded w-1/4" />
                      <div className="h-9 bg-neutral-100 dark:bg-neutral-955 rounded-xl w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredAndSortedProducts.length === 0 ? (
              /* No matches feedback state */
              <div className="py-16 text-center bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2rem] space-y-4 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-neutral-50 dark:bg-neutral-950 rounded-full flex items-center justify-center border border-dashed border-neutral-200">
                  <ShoppingBag className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-neutral-900 dark:text-white">Sin Coincidencias de Calzado</h4>
                  <p className="text-xs text-neutral-400 max-w-[320px] mx-auto leading-relaxed"> No logramos encontrar zapatos deportivos que coincidan con tu criterio. Intenta restablecer los filtros para ver todos.</p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restaurar Filtros de Calzado
                </button>
              </div>
            ) : (
              /* Products Grid Render */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetails={(p) => setActiveDetailId(p.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Decorative footer */}
      <footer className="bg-white dark:bg-neutral-950 border-t border-neutral-200/50 dark:border-neutral-900/60 transition-colors py-10 mt-16 text-xs text-neutral-400 dark:text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <span className="font-extrabold text-sm tracking-tight text-indigo-600 dark:text-indigo-400">SoleStyle</span>
            <p>Zapatillas de Alto Rendimiento. Todos los derechos reservados © 2026.</p>
          </div>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Garantía</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Privacidad</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Terminos de Uso</a>
          </div>
        </div>
      </footer>

      {/* Slide cart drawers */}
      <CartDrawer onOpenCheckout={() => setCheckoutOpen(true)} />

      {/* Payment Gateway Modal */}
      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />

      {/* Active product technical details modal */}
      {activeDetailId && (
        <ProductDetailsModal
          productId={activeDetailId}
          onClose={() => setActiveDetailId(null)}
        />
      )}

      {/* Combined login/register popup */}
      <AuthModal />

      {/* Notification Toast Container */}
      <ToastContainer />
    </div>
  );
}

// Global Providers layer wrapper
export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <HomePage />
      </QueryClientProvider>
    </Provider>
  );
}
