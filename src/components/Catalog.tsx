import { useState, useMemo } from 'react';
import { Search, ChevronDown, SlidersHorizontal, MessageSquare, Eye, Star, Info, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface CatalogProps {
  onOrderClick: (product: Product, chosenOptions?: { size?: string; color?: string; price?: number }) => void;
}

export default function Catalog({ onOrderClick }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('relevance');
  const [activeDetailProduct, setActiveDetailProduct] = useState<Product | null>(null);

  // Detail Modal chosen options
  const [chosenSize, setChosenSize] = useState<string>('');
  const [chosenColor, setChosenColor] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'info' | 'specs' | 'care'>('info');

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'llaveros', name: 'Llaveros' },
    { id: 'flores', name: 'Flores' },
    { id: 'bikinis', name: 'Bikinis' },
    { id: 'amigurumis', name: 'Amigurumis' },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...INITIAL_PRODUCTS];

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.detailedDescription.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const openProductDetail = (product: Product) => {
    setActiveDetailProduct(product);
    setChosenSize(product.sizeOptions?.[0] || '');
    setChosenColor(product.colorOptions?.[0]?.name || '');
    setActiveTab('info');
  };

  const closeProductDetail = () => {
    setActiveDetailProduct(null);
  };

  const handleOrderFromDetail = () => {
    if (!activeDetailProduct) return;
    
    // Calculate custom extra based on size
    let calculatedPrice = activeDetailProduct.price;
    if (chosenSize.includes('Grande')) {
      calculatedPrice += 20000;
    } else if (chosenSize.includes('Mediano')) {
      calculatedPrice += 10000;
    }

    onOrderClick(activeDetailProduct, {
      size: chosenSize,
      color: chosenColor,
      price: calculatedPrice
    });
    closeProductDetail();
  };

  const formatCOP = (num: number) => {
    return `$${num.toLocaleString('es-CO')} COP`;
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-surface-container-low" id="productos">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl text-on-surface mb-4 font-bold"
          >
            Nuestras Creaciones
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"
          />
          <p className="font-sans text-on-surface-variant max-w-lg mx-auto text-sm leading-relaxed mb-10">
            Cada puntada cuenta una historia de dedicación. Explora nuestras piezas más amadas o fíltralas para encontrar el detalle perfecto.
          </p>

          {/* Search, Filter and Sort controls */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface p-4 rounded-3xl shadow-sm border border-outline-variant/40 max-w-5xl mx-auto mb-10">
            {/* Category pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center md:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full font-sans text-xs font-semibold select-none cursor-pointer border transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                      : 'bg-white hover:bg-secondary/5 text-secondary border-secondary/30'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search and Sort layout */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-center">
              {/* Search */}
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-on-surface-variant/70" />
                <input
                  type="text"
                  placeholder="Buscar modelo..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-surface-container-low border border-outline-variant/60 rounded-full font-sans text-xs focus:outline-none focus:border-secondary text-on-surface"
                />
              </div>

              {/* Sort selector */}
              <div className="relative w-full sm:w-48">
                <SlidersHorizontal className="absolute left-3 top-2.5 w-4 h-4 text-on-surface-variant/70 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 bg-surface-container-low border border-outline-variant/60 rounded-full font-sans text-xs focus:outline-none focus:border-secondary appearance-none cursor-pointer text-on-surface"
                >
                  <option value="relevance">Organizar por</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="name-asc">Nombre: A - Z</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-on-surface-variant/70 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic products list */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProducts.length > 0 ? (
              filteredAndSortedProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4 }}
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-outline-variant/20 hover:border-secondary/20"
                >
                  {/* Photo area */}
                  <div className="h-64 overflow-hidden relative bg-surface-container-low">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 bg-white/90 backdrop-blur-md text-secondary border border-secondary-container rounded-full text-[10px] font-bold uppercase tracking-wider py-1 shadow-sm">
                        {product.category}
                      </span>
                    </div>
                    
                    {/* Floating star indicator */}
                    <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span>{product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Body text area */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-serif text-xl font-bold text-on-surface mb-2 tracking-tight group-hover:text-secondary transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-sans text-[13px] text-on-surface-variant mb-6 flex-grow leading-relaxed">
                      {product.description}
                    </p>

                    <div className="flex justify-between items-center pt-4 border-t border-outline-variant/30 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-secondary font-bold text-lg leading-none">
                          {formatCOP(product.price)}
                        </span>
                        <span className="text-[10px] text-on-surface-variant font-medium mt-1">Estimado básico</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openProductDetail(product)}
                          title="Ver detalles completos"
                          className="p-2.5 rounded-full text-secondary hover:bg-secondary/10 border border-secondary/20 transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOrderClick(product)}
                          className="flex items-center gap-2 bg-secondary text-on-secondary px-4 py-2 rounded-full font-semibold font-sans text-xs hover:bg-tertiary shadow-sm transition-all duration-300 transform active:scale-95 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Pedir
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary-container/20 flex items-center justify-center mx-auto mb-4">
                  <Info className="w-8 h-8 text-secondary" style={{ opacity: 0.6 }} />
                </div>
                <h4 className="font-serif text-on-surface text-lg font-bold">No encontramos creaciones</h4>
                <p className="font-sans text-sm text-on-surface-variant mt-2 max-w-sm mx-auto">
                  Prueba modificando tus términos de búsqueda o selecciona otra categoría. ¡Tejemos cualquier idea!
                </p>
                <button
                  onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                  className="mt-6 bg-secondary text-on-secondary px-6 py-2 rounded-full font-sans font-semibold text-xs cursor-pointer hover:bg-tertiary transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* DETAILED ACCORDION MODAL/DRAWER */}
      <AnimatePresence>
        {activeDetailProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProductDetail}
              className="absolute inset-0 bg-on-surface/50 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl flex flex-col md:flex-row border border-outline-variant/50"
            >
              {/* Photo section inside modal */}
              <div className="md:w-1/2 h-64 md:h-auto min-h-[300px] relative bg-surface-container-low">
                <img
                  src={activeDetailProduct.image}
                  alt={activeDetailProduct.name}
                  className="w-full h-full object-cover md:absolute inset-0"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={closeProductDetail}
                  className="md:hidden absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 focus:outline-none transition-colors"
                >
                  ✖
                </button>
              </div>

              {/* Contents section */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <button
                  onClick={closeProductDetail}
                  className="hidden md:block absolute top-6 right-6 text-on-surface/50 hover:text-secondary rounded-full p-1 border border-outline-variant/40 hover:border-secondary transition-all cursor-pointer"
                >
                  ✖
                </button>

                <div>
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-widest bg-primary-container/30 px-3 py-1 rounded-full border border-primary/20">
                    {activeDetailProduct.category}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-on-surface mt-4 mb-2 tracking-tight">
                    {activeDetailProduct.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-semibold mb-6">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{activeDetailProduct.rating.toFixed(1)} de 5.0</span>
                    <span className="text-outline/70">|</span>
                    <span className="text-secondary flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 100% Hecho por Cami
                    </span>
                  </div>

                  {/* Pricing Display */}
                  <div className="bg-surface-container-low p-4 rounded-2xl mb-6">
                    <span className="text-xs text-on-surface-variant font-medium block">Precio Base Estimado</span>
                    <span className="text-xl font-bold text-secondary tracking-tight block mt-0.5">
                      {formatCOP(
                        activeDetailProduct.price + 
                        (chosenSize.includes('Grande') ? 20000 : chosenSize.includes('Mediano') ? 10000 : 0)
                      )}
                    </span>
                    <span className="text-[10px] text-outline mt-1 block">
                      *El valor final puede ajustarse levemente según combinaciones especiales de color.
                    </span>
                  </div>

                  {/* Modular tabbed system */}
                  <div className="flex border-b border-outline-variant/50 mb-4 text-xs font-semibold font-sans">
                    <button
                      onClick={() => setActiveTab('info')}
                      className={`pb-2 pr-3 border-b-2 cursor-pointer transition-all duration-300 ${
                        activeTab === 'info' ? 'border-secondary text-secondary' : 'border-transparent text-outline'
                      }`}
                    >
                      Descripción
                    </button>
                    <button
                      onClick={() => setActiveTab('specs')}
                      className={`pb-2 px-3 border-b-2 cursor-pointer transition-all duration-300 ${
                        activeTab === 'specs' ? 'border-secondary text-secondary' : 'border-transparent text-outline'
                      }`}
                    >
                      Detalles Técnicos
                    </button>
                    <button
                      onClick={() => setActiveTab('care')}
                      className={`pb-2 pl-3 border-b-2 cursor-pointer transition-all duration-300 ${
                        activeTab === 'care' ? 'border-secondary text-secondary' : 'border-transparent text-outline'
                      }`}
                    >
                      Instrucciones de Cuidado
                    </button>
                  </div>

                  {/* Tab Body */}
                  <div className="min-h-[110px] font-sans text-xs text-on-surface-variant leading-relaxed mb-6">
                    {activeTab === 'info' && <p>{activeDetailProduct.detailedDescription}</p>}
                    
                    {activeTab === 'specs' && (
                      <ul className="space-y-1.5">
                        {activeDetailProduct.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-secondary flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === 'care' && (
                      <div className="space-y-2 text-on-surface-variant">
                        <p><strong>Lavar a mano:</strong> Usa agua templada tirando a fría y una porción mínima de jabón suave o champú para bebés.</p>
                        <p><strong>No retorcer:</strong> Envuelve sobre una toalla limpia para que absorba el exceso de humedad, apretando con sutileza.</p>
                        <p><strong>Secar en horizontal:</strong> Ponlo plano sobre una percha o toalla seca a la sombra. Jamás lo cuelgues mojado por los cabos o perderá su simetría.</p>
                      </div>
                    )}
                  </div>

                  {/* Size Choice Grid */}
                  {activeDetailProduct.sizeOptions && activeDetailProduct.sizeOptions.length > 0 && (
                    <div className="mb-4">
                      <span className="text-xs font-bold text-on-surface select-none block mb-2">Selección de Tamaño</span>
                      <div className="flex flex-wrap gap-2">
                        {activeDetailProduct.sizeOptions.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setChosenSize(sz)}
                            className={`px-3 py-1.5 rounded-lg font-sans text-[11px] font-semibold cursor-pointer border transition-colors ${
                              chosenSize === sz
                                ? 'bg-secondary text-on-secondary border-secondary'
                                : 'bg-white hover:bg-secondary/5 text-secondary border-secondary/30'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color Palette selectors */}
                  {activeDetailProduct.colorOptions && activeDetailProduct.colorOptions.length > 0 && (
                    <div className="mb-6">
                      <span className="text-xs font-bold text-on-surface select-none block mb-2">Opción de Coloración</span>
                      <div className="flex flex-wrap gap-2">
                        {activeDetailProduct.colorOptions.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => setChosenColor(color.name)}
                            title={color.name}
                            className={`px-3 py-1.5 rounded-lg font-sans text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer border transition-colors ${
                              chosenColor === color.name
                                ? 'bg-secondary text-on-secondary border-secondary'
                                : 'bg-white hover:bg-secondary/5 text-secondary border-secondary/30'
                            }`}
                          >
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block flex-shrink-0" 
                              style={{ backgroundColor: color.hex }}
                            />
                            <span>{color.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex items-center gap-3">
                  <button
                    onClick={handleOrderFromDetail}
                    className="w-full bg-secondary text-on-secondary py-3.5 rounded-full font-sans text-xs font-bold shadow-md hover:bg-tertiary transition-colors flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" /> Coordinar por WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
