import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../context/AppContext';

// Helper component to recenter map programmatically
const MapController = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 15, { duration: 1.2 });
    }
  }, [center, zoom, map]);
  return null;
};

// Create custom DOM markers using L.divIcon
const createCustomIcon = (status, category) => {
  const isResolved = status === 'Limpo';
  const isPending = status === 'Pendente';

  const bgColor = isResolved
    ? 'bg-primary-container text-on-primary-container border-surface-container-lowest'
    : isPending
      ? 'bg-secondary-container text-white border-surface-container-lowest animate-pulse-glow pulse-urgent'
      : 'bg-tertiary text-white border-surface-container-lowest';

  const iconName = isResolved ? 'check_circle' : isPending ? 'warning' : 'manage_search';
  const pointerColor = isResolved ? '#10b981' : isPending ? '#fd761a' : '#2b6954';

  const html = `
    <div class="eco-marker-pin group" style="width: 44px; height: 50px; position: relative;">
      <div class="w-10 h-10 ${bgColor} rounded-full flex items-center justify-center shadow-lg border-2 z-10 relative">
        <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">
          ${iconName}
        </span>
      </div>
      <div style="
        width: 0; 
        height: 0; 
        border-left: 8px solid transparent; 
        border-right: 8px solid transparent; 
        border-top: 10px solid ${pointerColor}; 
        position: absolute; 
        bottom: 2px; 
        left: 50%; 
        transform: translateX(-50%);
        z-index: 0;
      "></div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-eco-marker',
    iconSize: [44, 50],
    iconAnchor: [22, 50],
    popupAnchor: [0, -48]
  });
};

export const LeafletMap = ({ reports, onSelectReport }) => {
  const { searchQuery } = useApp();
  const defaultCenter = [-23.5615, -46.6560]; // São Paulo Center (Paulista Ave)
  const mapRef = useRef(null);
  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY;
  const tileUrl = cartoApiKey
    ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`
    : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const tileAttribution = cartoApiKey
    ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

  // Filter reports if search query is present
  const filteredReports = reports.filter((rep) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      rep.title.toLowerCase().includes(query) ||
      rep.address.toLowerCase().includes(query) ||
      rep.categoryLabel.toLowerCase().includes(query)
    );
  });

  const handleLocateMe = () => {
    if (navigator.geolocation && mapRef.current) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          mapRef.current.flyTo([latitude, longitude], 16, { duration: 1.5 });
        },
        () => {
          // Fallback to default
          mapRef.current.flyTo(defaultCenter, 15);
        }
      );
    }
  };

  return (
    <div className="w-full h-full relative overflow-hidden">
      <MapContainer
        center={defaultCenter}
        zoom={14}
        scrollWheelZoom={true}
        zoomControl={false}
        className="w-full h-full"
        ref={mapRef}
      >
        {/* Uses OpenStreetMap by default (no API key needed) or CARTO Voyager when VITE_CARTO_API_KEY is set */}
        <TileLayer
          attribution={tileAttribution}
          url={tileUrl}
          maxZoom={19}
        />

        {filteredReports.map((report) => (
          <Marker
            key={report.id}
            position={report.coordinates}
            icon={createCustomIcon(report.status, report.category)}
            eventHandlers={{
              click: () => {
                // Optional action on pin click
              }
            }}
          >
            <Popup className="custom-eco-popup">
              <div className="w-64 p-3 bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl flex flex-col gap-2">
                <div className="relative h-28 w-full rounded-xl overflow-hidden bg-surface-container-high">
                  <img
                    src={report.imageUrl}
                    alt={report.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${report.status === 'Limpo'
                        ? 'bg-primary-container text-on-primary-container'
                        : report.status === 'Pendente'
                          ? 'bg-[#fff0e6] text-secondary border border-secondary/20'
                          : 'bg-surface-variant text-on-surface'
                      }`}>
                      {report.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-on-surface dark:text-inverse-on-surface line-clamp-1">
                    {report.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant dark:text-outline flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                    {report.address}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-outline-variant/20">
                  <span className="text-[11px] text-on-surface-variant">
                    {report.createdAt}
                  </span>
                  <button
                    onClick={() => onSelectReport(report)}
                    className="px-3 py-1 bg-primary text-on-primary text-xs font-semibold rounded-lg hover:bg-surface-tint active:scale-95 transition-all shadow-sm flex items-center gap-1"
                  >
                    Ver detalhes
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Floating Geolocation Button */}
      <button
        onClick={handleLocateMe}
        title="Minha Localização Atual"
        className="absolute top-20 right-4 z-[400] w-11 h-11 bg-surface-container-lowest dark:bg-inverse-surface text-primary dark:text-primary-fixed-dim rounded-2xl flex items-center justify-center shadow-[0_4px_16px_rgba(11,28,48,0.12)] border border-outline-variant/30 hover:scale-105 active:scale-95 transition-all"
      >
        <span className="material-symbols-outlined text-2xl fill-icon">
          my_location
        </span>
      </button>
    </div>
  );
};
