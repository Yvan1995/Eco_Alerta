import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const CreateReportView = () => {
  const { addReport, setActiveTab } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('entulho');
  const [address, setAddress] = useState('Rua das Flores, 123 - Bela Vista');
  const [coordinates, setCoordinates] = useState([-23.5625, -46.6548]);
  const [description, setDescription] = useState('');
  const [previewImage, setPreviewImage] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: 'entulho', label: 'Entulho', icon: 'broken_image', desc: 'Restos de obra e materiais' },
    { id: 'eletronicos', label: 'Eletrônicos', icon: 'devices', desc: 'Pilhas, computadores e fios' },
    { id: 'organico', label: 'Orgânico', icon: 'compost', desc: 'Restos de podas e vegetais' },
    { id: 'outros', label: 'Outros', icon: 'category', desc: 'Móveis, pneus e plásticos' }
  ];

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1024;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPreviewImage(canvas.toDataURL('image/jpeg', 0.78));
        } else {
          setPreviewImage(dataUrl);
        }
      };
      img.onerror = () => setPreviewImage(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoordinates([latitude, longitude]);
          setAddress(`Rua Próxima, Coordenadas: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          setIsLocating(false);
        },
        () => {
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setIsLocating(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedCat = categories.find((c) => c.id === category);

    setTimeout(() => {
      addReport({
        title: title.trim() || `Descarte de ${selectedCat?.label || 'Resíduos'}`,
        category,
        categoryLabel: selectedCat?.label || 'Outros',
        address,
        coordinates,
        description: description.trim() || 'Foco de lixo registrado no local para coleta prioritária.',
        imageUrl: previewImage || 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80'
      });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="min-h-screen pt-20 pb-28 px-4 md:px-8 bg-surface dark:bg-on-surface transition-colors flex justify-center">
      <main className="w-full max-w-2xl flex flex-col gap-6 animate-fade-in-up">
        {/* Header */}
        <div>
          <button
            onClick={() => setActiveTab('map')}
            className="flex items-center gap-1 text-xs font-bold text-primary mb-2 hover:underline"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Voltar ao Mapa
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-on-surface dark:text-inverse-on-surface tracking-tight">
            Nova Denúncia
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-outline mt-1">
            Ajude a manter nossa cidade limpa registrando um novo foco de resíduos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Photo Upload Section */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface dark:text-inverse-on-surface">
                Evidência Fotográfica <span className="text-secondary">*</span>
              </label>
              {previewImage && (
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="text-xs text-error font-semibold hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">delete</span>
                  Remover foto
                </button>
              )}
            </div>

            {previewImage ? (
              <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-outline-variant/40 shadow-inner group">
                <img
                  src={previewImage}
                  alt="Pré-visualização da denúncia"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <label className="px-4 py-2 bg-white/90 text-on-surface font-bold text-xs rounded-xl cursor-pointer hover:bg-white transition-all shadow-lg">
                    Trocar Foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <label className="relative w-full h-56 rounded-2xl border-2 border-dashed border-outline-variant hover:border-primary bg-surface-container-low dark:bg-inverse-surface/60 hover:bg-surface-container-high transition-all flex flex-col items-center justify-center cursor-pointer group p-4 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-on-primary flex items-center justify-center mb-3 transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                </div>
                <p className="text-sm font-bold text-on-surface dark:text-inverse-on-surface group-hover:text-primary transition-colors">
                  Tirar foto ou selecionar da galeria
                </p>
                <p className="text-xs text-on-surface-variant dark:text-outline mt-1">
                  Formatos suportados: JPG, PNG, WEBP
                </p>
              </label>
            )}
          </section>

          {/* Title */}
          <section className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface dark:text-inverse-on-surface" htmlFor="report-title">
              Título / Resumo
            </label>
            <input
              id="report-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Entulho acumulado na calçada"
              className="w-full px-4 py-3 rounded-xl border border-outline-variant/40 bg-surface-container-lowest dark:bg-inverse-surface text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </section>

          {/* Waste Category Selection */}
          <section className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface dark:text-inverse-on-surface">
              Tipo de Resíduo <span className="text-secondary">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center h-28 relative ${
                      isSelected
                        ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-[0_4px_16px_rgba(0,108,73,0.15)] ring-1 ring-primary'
                        : 'border-outline-variant/40 bg-surface-container-lowest dark:bg-inverse-surface hover:border-outline hover:bg-surface-container-low'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[14px]">check</span>
                      </div>
                    )}
                    <span className={`material-symbols-outlined text-3xl mb-1.5 transition-colors ${
                      isSelected ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface-variant'
                    }`}>
                      {cat.icon}
                    </span>
                    <span className={`text-xs font-bold ${
                      isSelected ? 'text-primary dark:text-primary-fixed-dim' : 'text-on-surface dark:text-inverse-on-surface'
                    }`}>
                      {cat.label}
                    </span>
                    <span className="text-[10px] text-on-surface-variant truncate max-w-full px-1">
                      {cat.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Location Section */}
          <section className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface dark:text-inverse-on-surface">
                Localização do Foco <span className="text-secondary">*</span>
              </label>
              <button
                type="button"
                onClick={handleGetLocation}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span className={`material-symbols-outlined text-[16px] fill-icon ${isLocating ? 'animate-spin' : ''}`}>
                  my_location
                </span>
                {isLocating ? 'Obtendo GPS...' : 'Atualizar Localização'}
              </button>
            </div>

            <div className="relative w-full rounded-2xl border border-outline-variant/40 bg-surface-container-lowest dark:bg-inverse-surface p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-2xl fill-icon">location_on</span>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Endereço aproximado com número e bairro"
                    className="w-full text-xs font-bold text-on-surface dark:text-inverse-on-surface bg-transparent focus:outline-none focus:underline"
                  />
                  <p className="text-[11px] text-on-surface-variant">
                    Coordenadas: {coordinates[0].toFixed(4)}, {coordinates[1].toFixed(4)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Additional Notes */}
          <section className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface dark:text-inverse-on-surface" htmlFor="observation">
              Observações Adicionais (Opcional)
            </label>
            <textarea
              id="observation"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Ex: Há risco de proliferação de insetos ou bloqueio de bueiro..."
              className="w-full p-4 rounded-xl border border-outline-variant/40 bg-surface-container-lowest dark:bg-inverse-surface text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none placeholder:text-on-surface-variant/40"
            />
          </section>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-on-primary py-4 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.98] shadow-lg shadow-primary/25 transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined fill-icon text-xl">
                {isSubmitting ? 'hourglass_top' : 'send'}
              </span>
              <span>{isSubmitting ? 'Registrando denúncia...' : 'Enviar Denúncia (+50 Pontos Eco)'}</span>
            </button>
            <p className="text-center text-[11px] text-on-surface-variant mt-2">
              Sua denúncia será georreferenciada e compartilhada instantaneamente com a comunidade.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};
