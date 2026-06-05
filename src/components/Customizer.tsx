import { useState, useRef, DragEvent, ChangeEvent, useMemo } from 'react';
import { Sparkles, UploadCloud, Trash2, HelpCircle, RefreshCw, Palette, Check, ArrowRight, ArrowLeft, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Customizer() {
  const [step, setStep] = useState<number>(1);
  const [category, setCategory] = useState<string>('amigurumi');
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
  
  // Custom Color Selection States
  const [primaryColor, setPrimaryColor] = useState<string>('#E8D5C0');
  const [secondaryColor, setSecondaryColor] = useState<string>('#914754');
  const [yarnType, setYarnType] = useState<string>('algodon-mercerizado');
  
  // Custom specifications
  const [customBrief, setCustomBrief] = useState<string>('');
  const [hasAccessories, setHasAccessories] = useState<boolean>(false);
  const [urgency, setUrgency] = useState<string>('standard');
  
  // File upload state (Drag & Drop + Manual selective)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Common quick color selections
  const quickColors = [
    { name: 'Crema natural', hex: '#fffaf0' },
    { name: 'Rosa Pastel', hex: '#ffccd5' },
    { name: 'Amarillo Girasol', hex: '#ffd166' },
    { name: 'Menta Fresco', hex: '#a8dadc' },
    { name: 'Terracota Boho', hex: '#e07a5f' },
    { name: 'Azul Celeste', hex: '#90e0ef' },
    { name: 'Café Tierra', hex: '#8c6239' },
    { name: 'Rojo Pasión', hex: '#d90429' },
  ];

  // Dynamic estimated calculator
  const estimatedPrice = useMemo(() => {
    let base = 0;
    
    // Category base
    switch (category) {
      case 'llavero':
        base = 12000;
        break;
      case 'flor':
        base = 18000;
        break;
      case 'amigurumi':
        base = 35000;
        break;
      case 'prenda':
        base = 65000;
        break;
      default:
        base = 25000;
    }

    // Size modifier
    if (size === 'small') {
      base *= 0.8;
    } else if (size === 'large') {
      base *= 1.5;
    }

    // Material and extra modifiers
    if (yarnType === 'velvet') {
      base += 8000; // Premium velvet yarn
    }
    if (hasAccessories) {
      base += 10000; // Extra details like clothing, crowns, or metallic links
    }
    if (urgency === 'express') {
      base += 15000; // Express fabrication timeline
    }

    return {
      low: Math.round(base * 0.9 / 1000) * 1000,
      high: Math.round(base * 1.1 / 1000) * 1000,
    };
  }, [category, size, yarnType, hasAccessories, urgency]);

  // Use native useMemo

  // Handle Drag Events
  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      // Basic type validation
      if (file.type.startsWith('image/')) {
        setUploadedFile(file);
      } else {
        alert('Por favor, ingresa un archivo de imagen (PNG, JPG, JPEG) como referencia.');
      }
    }
  };

  const handleManualUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearUploadedFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleShareQuote = () => {
    const sizeLabels = { small: 'Pequeño / Sencillo', medium: 'Mediano / Estándar', large: 'Grande / Complejo' };
    const yarnLabels = {
      'algodon-mercerizado': 'Algodón mercerizado (firme y brillante)',
      'lana-clasica': 'Lana acrílica clásica (suave y abrigadora)',
      'velvet': 'tipo Velvet / Terciopelo (súper acolchado premium)',
    };

    const textPayload = `Hola Cami! Me encanta tu trabajo y diseñé mi idea en tu cotizador web:
------------------------------
🌸 *Categoría:* ${category.toUpperCase()}
📏 *Tamaño:* ${sizeLabels[size]}
🎨 *Color Base:* ${primaryColor}
🎨 *Color Secundario:* ${secondaryColor}
🧶 *Fibra:* ${yarnLabels[yarnType as keyof typeof yarnLabels] || yarnType}
✨ *Detalles extra:* ${hasAccessories ? 'Sí, requiere gorritos/accesorios' : 'Ninguno'}
🕒 *Plazo solicitado:* ${urgency === 'express' ? 'EXPRESS (Urgente)' : 'Estándar'}
📝 *Idea del diseño:* ${customBrief || 'Sin anotación adicional'}
💰 *Rango cotizado:* $${estimatedPrice.low.toLocaleString('es-CO')} - $${estimatedPrice.high.toLocaleString('es-CO')} COP
${uploadedFile ? `📸 *Imagen adjunta:* Tengo una foto de referencia llamada "${uploadedFile.name}" preparada para enviarte!` : ''}
------------------------------
¿Me podrías agendar o confirmar este pedido personalizado?`;

    // Opens Whatsapp link
    const whatsappLink = `https://wa.me/573000000000?text=${encodeURIComponent(textPayload)}`;
    window.open(whatsappLink, '_blank');
  };

  const handleReset = () => {
    setStep(1);
    setCategory('amigurumi');
    setSize('medium');
    setPrimaryColor('#E8D5C0');
    setSecondaryColor('#914754');
    setYarnType('algodon-mercerizado');
    setCustomBrief('');
    setHasAccessories(false);
    setUrgency('standard');
    setUploadedFile(null);
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-white min-h-[80vh] flex flex-col justify-center" id="personalizar">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Title and Intro */}
        <div className="text-center mb-12">
          <span className="font-display text-2xl text-secondary select-none block mb-2">Diseñador Interactivo</span>
          <h2 className="font-serif text-3xl md:text-4xl text-on-surface font-semibold tracking-tight">
            Teje tu propia idea
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-4 mb-6" />
          <p className="font-sans text-on-surface-variant max-w-xl mx-auto text-sm leading-relaxed">
            Personaliza el tamaño, selecciona tu combinación de colores ideal y envíanos una foto. Calcularemos al instante un coste estimado y lo coordinaremos por WhatsApp.
          </p>
        </div>

        {/* Outer Split Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start bg-surface-container-low rounded-3xl p-6 md:p-8 border border-outline-variant/30 shadow-md">
          
          {/* LEFT SIDE: Dynamic Forms & Steps (8 columns) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col justify-between min-h-[460px]">
            
            {/* Step Counter Headers */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-outline-variant/20 select-none">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                Paso {step} de 4
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className={`w-6 h-1.5 rounded-full transition-all duration-300 ${
                      step >= num ? 'bg-secondary' : 'bg-outline-variant/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Stepped Form Sections */}
            <div className="flex-grow">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-3 block">1. ¿Qué te gustaría que tejamos?</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { id: 'amigurumi', name: 'Amigurumi', desc: 'Muñeco tierno' },
                          { id: 'llavero', name: 'Llavero', desc: 'Detalle portátil' },
                          { id: 'flor', name: 'Flor / Bouquet', desc: 'Arreglos eternos' },
                          { id: 'prenda', name: 'Prenda / Bikini', desc: 'A tu medida' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCategory(item.id)}
                            className={`p-4 rounded-xl border text-left flex flex-col justify-between h-24 cursor-pointer transition-all ${
                              category === item.id
                                ? 'border-secondary bg-secondary/5 text-secondary shadow-sm ring-1 ring-secondary/20'
                                : 'border-outline-variant hover:border-secondary/40 text-on-surface hover:bg-neutral-50'
                            }`}
                          >
                            <span className="text-xs font-bold font-sans block">{item.name}</span>
                            <span className="text-[10px] text-on-surface-variant font-medium block mt-1">{item.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-on-surface mb-3 block">2. Selecciona la complejidad y tamaño</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: 'small', label: 'Pequeño', desc: '~ 5-10 cm / Simple' },
                          { id: 'medium', label: 'Mediano', desc: '~ 15-20 cm / Estándar' },
                          { id: 'large', label: 'Grande', desc: '~ 30+ cm / Complejo' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSize(item.id as 'small' | 'medium' | 'large')}
                            className={`p-3.5 rounded-xl border text-center cursor-pointer transition-all ${
                              size === item.id
                                ? 'border-secondary bg-secondary/5 text-secondary font-bold'
                                : 'border-outline-variant hover:border-secondary/30 hover:bg-neutral-50'
                            }`}
                          >
                            <span className="text-xs font-bold block">{item.label}</span>
                            <span className="text-[9px] text-on-surface-variant font-medium mt-1 block leading-none">{item.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-3 block flex items-center gap-1.5">
                        <Palette className="w-4 h-4 text-secondary" /> Color base primordial
                      </label>
                      
                      {/* Flex rapid selective palettes */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {quickColors.map((col) => (
                          <button
                            key={col.hex}
                            type="button"
                            onClick={() => setPrimaryColor(col.hex)}
                            title={col.name}
                            className={`w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-90 ${
                              primaryColor.toLowerCase() === col.hex.toLowerCase() 
                                ? 'scale-110 shadow-md border-secondary border-2' 
                                : 'border-black/15 hover:scale-105'
                            }`}
                            style={{ backgroundColor: col.hex }}
                          >
                            {primaryColor.toLowerCase() === col.hex.toLowerCase() && (
                              <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Custom color input fallback */}
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="w-10 h-10 border border-outline-variant rounded-lg cursor-pointer bg-transparent"
                        />
                        <div>
                          <span className="text-[11px] font-semibold text-on-surface block">Código personalizado</span>
                          <span className="text-[10px] text-on-surface-variant font-mono uppercase block">{primaryColor}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-on-surface mb-3 block flex items-center gap-1.5">
                        <Palette className="w-4 h-4 text-secondary/70" /> Color de contraste secundario
                      </label>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {quickColors.map((col) => (
                          <button
                            key={col.hex}
                            type="button"
                            onClick={() => setSecondaryColor(col.hex)}
                            title={col.name}
                            className={`w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-90 ${
                              secondaryColor.toLowerCase() === col.hex.toLowerCase() 
                                ? 'scale-110 shadow-md border-secondary border-2' 
                                : 'border-black/15 hover:scale-105'
                            }`}
                            style={{ backgroundColor: col.hex }}
                          >
                            {secondaryColor.toLowerCase() === col.hex.toLowerCase() && (
                              <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
                            )}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="w-10 h-10 border border-outline-variant rounded-lg cursor-pointer bg-transparent"
                        />
                        <div>
                          <span className="text-[11px] font-semibold text-on-surface block">Contraste personalizado</span>
                          <span className="text-[10px] text-on-surface-variant font-mono uppercase block">{secondaryColor}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Fiber selections */}
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-2 block">1. Tipo de hilaza preferida</label>
                      <select
                        value={yarnType}
                        onChange={(e) => setYarnType(e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/60 p-2.5 rounded-xl font-sans text-xs focus:outline-none focus:border-secondary text-on-surface"
                      >
                        <option value="algodon-mercerizado">Hebra algodón mercerizado tradicional (brillante y firme)</option>
                        <option value="lana-clasica">Lana acrílica mullida antialérgica (ideal para juguetes clásicos)</option>
                        <option value="velvet">Hebra velvet especial de terciopelo (tacto súper peluchito - premium)</option>
                      </select>
                    </div>

                    {/* File Drag and Drop compliance layout */}
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-2 block flex items-center justify-between">
                        <span>2. Sube una foto de referencia</span>
                        <span className="text-[10px] text-outline/80 font-normal">Opcional</span>
                      </label>

                      {/* Drag & Drop compliance component */}
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={triggerFileInput}
                        className={`border-2 border-dashed py-8 px-4 rounded-xl text-center cursor-pointer transition-all duration-300 ${
                          isDragActive
                            ? 'border-secondary bg-secondary/5 scale-[0.99]'
                            : uploadedFile
                            ? 'border-green-400 bg-green-50/25'
                            : 'border-outline-variant/70 hover:border-secondary/40 hover:bg-neutral-50/45'
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleManualUpload}
                          className="hidden"
                        />

                        {uploadedFile ? (
                          <div className="flex flex-col items-center justify-center p-2">
                            <div className="flex items-center gap-2 mb-2 bg-green-100 text-green-800 p-2 rounded-xl text-xs font-semibold">
                              <Check className="w-4 h-4 text-green-700" />
                              <span>¡Imagen Cargada con Éxito!</span>
                            </div>
                            <span className="text-[11px] font-bold text-on-surface truncate max-w-xs">{uploadedFile.name}</span>
                            <span className="text-[9px] text-on-surface-variant mb-4">Size: {(uploadedFile.size / 1024).toFixed(1)} KB</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                clearUploadedFile();
                              }}
                              className="flex items-center gap-1.5 hover:text-red-700 text-red-500 font-bold font-sans text-xs hover:bg-red-50 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Eliminar foto
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center">
                            <UploadCloud className="w-10 h-10 text-secondary mb-3 animate-pulse" />
                            <p className="text-xs font-bold text-on-surface mb-1">
                              Arrastra tu foto de referencia aquí
                            </p>
                            <p className="text-[10px] text-on-surface-variant">
                              o haz click para buscar en tu computadora (PNG, JPG, JPEG)
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Brief notes */}
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-2 block">1. Cuéntanos detalles de tu idea en palabras</label>
                      <textarea
                        value={customBrief}
                        onChange={(e) => setCustomBrief(e.target.value)}
                        placeholder="Ejemplo: 'Quiero un osito de peluche con bufanda verde oliva militar y un gorrito de marinero. Por favor agregar las iniciales M.G. bordadas en el pecho...'"
                        rows={4}
                        className="w-full bg-surface-container border border-outline-variant/60 p-3 rounded-xl font-sans text-xs focus:outline-none focus:border-secondary text-on-surface resize-none leading-relaxed"
                      />
                    </div>

                    {/* Accessories selectors */}
                    <div>
                      <label className="text-xs font-bold text-on-surface mb-3 block">2. Inclusiones extras</label>
                      <div className="space-y-3 font-sans text-xs">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={hasAccessories}
                            onChange={(e) => setHasAccessories(e.target.checked)}
                            className="w-4 h-4 accent-secondary rounded border-outline-variant text-secondary"
                          />
                          <span className="text-on-surface-variant font-medium">Reclama accesorios bordados / coronas, vestimenta o detalles complejos (+ $10.000 COP)</span>
                        </label>

                        <div className="pt-2 border-t border-outline-variant/10">
                          <span className="text-[10px] font-bold text-on-surface/80 block mb-2">Plazo de Entrega</span>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-1.5 cursor-pointer select-none">
                              <input
                                type="radio"
                                name="urgency"
                                value="standard"
                                checked={urgency === 'standard'}
                                onChange={() => setUrgency('standard')}
                                className="w-3.5 h-3.5 accent-secondary"
                              />
                              <span className="text-on-surface-variant font-medium">Estándar (9-12 días)</span>
                            </label>

                            <label className="flex items-center gap-1.5 cursor-pointer select-none">
                              <input
                                type="radio"
                                name="urgency"
                                value="express"
                                checked={urgency === 'express'}
                                onChange={() => setUrgency('express')}
                                className="w-3.5 h-3.5 accent-secondary"
                              />
                              <span className="text-on-surface-variant font-medium text-red-700 font-semibold">Express (3-5 días - + $15.000 COP)</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Stepped Controls row */}
            <div className="flex justify-between items-center pt-8 border-t border-outline-variant/15 mt-8 select-none">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => s - 1)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full font-semibold font-sans text-xs border transition-all ${
                  step === 1
                    ? 'border-outline-variant/30 text-outline-variant/70 cursor-not-allowed'
                    : 'border-secondary/30 hover:bg-secondary/5 text-secondary cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Anterior
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="flex items-center gap-1.5 bg-secondary text-on-secondary px-5 py-2.5 rounded-full font-semibold font-sans text-xs hover:bg-tertiary transition-colors shadow-sm cursor-pointer"
                >
                  Siguiente <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleShareQuote}
                  className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-on-secondary px-6 py-3 rounded-full font-bold font-sans text-xs transition-colors shadow-md animate-bounce transform hover:scale-[1.02] cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" /> Solicitar Presupuesto
                </button>
              )}
            </div>

          </div>

          {/* RIGHT SIDE: Real-time interactive canvas / pricing estimate widget (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Realtime Design Visualization card */}
            <div className="bg-white rounded-2xl p-6 border border-outline-variant/20 shadow-sm text-center">
              <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-4">Vista Previa Interactiva</span>
              
              {/* Yarn simulation visual card container */}
              <div className="w-32 h-32 rounded-full mx-auto relative flex items-center justify-center p-3 shadow-inner bg-gradient-to-tr from-stone-50 to-stone-100 border border-outline-variant">
                
                {/* Simulated outer wrap yarn with custom colors */}
                <div 
                  className="w-full h-full rounded-full animate-pulse transition-all duration-500"
                  style={{
                    boxShadow: `0 0 16px ${primaryColor}70`,
                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`
                  }}
                />

                {/* Simulated core texture circles */}
                <div className="absolute inset-0 m-4 rounded-full border-2 border-dashed border-white/40 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute inset-0 m-8 rounded-full border border-dotted border-white/20" />
                
                <HelpCircle className="absolute w-5 h-5 text-white/70 hover:scale-110 transition-transform cursor-help" title="Configuración de tu Paleta" />
              </div>

              <div className="mt-4 space-y-1 font-sans">
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider">{category}</h4>
                <div className="flex gap-2 justify-center items-center py-2 select-none">
                  <span className="text-[10px] text-on-surface-variant font-medium flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full inline-block border border-black/10" style={{ backgroundColor: primaryColor }} /> Base
                  </span>
                  <span className="text-outline text-[10px]">|</span>
                  <span className="text-[10px] text-on-surface-variant font-medium flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full inline-block border border-black/10" style={{ backgroundColor: secondaryColor }} /> Secundario
                  </span>
                </div>
                <div className="inline-flex gap-1.5 justify-center py-1 flex-wrap">
                  <span className="bg-primary-container/20 text-on-primary-container text-[9px] px-2 py-0.5 rounded-full border border-primary/10 font-bold uppercase">
                    Talla {size}
                  </span>
                  {hasAccessories && (
                    <span className="bg-rose-50 border border-rose-200 text-rose-700 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase shadow-sm">
                      + Accesorios
                    </span>
                  )}
                  {urgency === 'express' && (
                    <span className="bg-red-50 border border-red-200 text-red-700 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase shadow-sm">
                      Express ⚡
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Estimated pricing card */}
            <div className="bg-secondary text-on-secondary rounded-2xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none">
                <Sparkles className="w-32 h-32 text-white" />
              </div>

              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 block mb-1">Presupuesto Estimado</span>
              <div className="flex items-baseline gap-2 mb-2">
                <h3 className="font-serif text-2xl font-bold tracking-tight">
                  ${estimatedPrice.low.toLocaleString('es-CO')} - ${estimatedPrice.high.toLocaleString('es-CO')}
                </h3>
                <span className="text-xs font-semibold opacity-90 font-sans">COP</span>
              </div>
              <p className="text-[10px] opacity-90 leading-relaxed font-sans font-medium">
                Este rango representa una aproximación justa de valor para tejer tu diseño personalizado. Al concretarlo por WhatsApp fijaremos el costo final cerrado de mutuo acuerdo.
              </p>

              <div className="pt-4 border-t border-white/20 mt-4 flex items-center justify-between">
                <span className="text-[10px] opacity-85 font-sans flex items-center gap-1">
                  💡 ¿Cambiar configuraciones?
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[10px] font-bold text-white hover:underline hover:scale-105 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" /> Reiniciar formulario
                </button>
              </div>
            </div>

            {/* Safety badge */}
            <div className="bg-primary-container/30 border border-primary/15 rounded-2xl p-4 flex gap-3 text-xs">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-secondary flex-shrink-0">
                ⭐
              </div>
              <div>
                <strong className="text-on-primary-container block font-sans">Garantía Hecho a Mano</strong>
                <span className="text-on-primary-container/80 leading-normal block mt-0.5">
                  Cada pieza es única. Recibirás fotos de avance durante el tejido por si deseas ajustar colores sobre la marcha.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
