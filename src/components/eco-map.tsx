import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export type MapMarker = { id: string; lat: number; lng: number; color: string; icon: string; size?: number };

function Events({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({ click: (e) => onMapClick?.(e.latlng.lat, e.latlng.lng) });
  return null;
}
function Fly({ to }: { to?: [number, number] | undefined }) {
  const map = useMap();
  useEffect(() => { if (to) map.flyTo(to, Math.max(map.getZoom(), 13)); }, [to, map]);
  return null;
}
function Fit({ points }: { points?: [number, number][] | undefined }) {
  const map = useMap();
  useEffect(() => { if (points && points.length > 1) map.fitBounds(points, { padding: [30, 30] }); }, [points, map]);
  return null;
}

const iconFor = (m: MapMarker, selected: boolean) => {
  const sz = m.size ?? 30;
  return L.divIcon({
    className: "",
    iconSize: [sz, sz],
    iconAnchor: [sz / 2, sz / 2],
    html: `<div class="eco-pin${selected ? " is-selected" : ""}" style="width:${sz}px;height:${sz}px;background:${m.color}">${m.icon}</div>`,
  });
};

export default function EcoMap({ markers, selectedId, onSelect, onMapClick, pin, flyTo, fit, me, heat, zoom = 10 }: {
  markers: MapMarker[]; selectedId?: string | null | undefined; onSelect?: (id: string) => void;
  onMapClick?: (lat: number, lng: number) => void; pin?: [number, number] | null | undefined;
  flyTo?: [number, number] | undefined; fit?: [number, number][] | undefined; me?: [number, number] | null | undefined;
  heat?: { lat: number; lng: number; count: number }[]; zoom?: number;
}) {
  return (
    <MapContainer center={[25.12, 55.25]} zoom={zoom} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution="Tiles © Esri — Esri, DeLorme, NAVTEQ"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        maxZoom={19}
      />
      <Events {...(onMapClick ? { onMapClick } : {})} />
      <Fly to={flyTo} />
      <Fit points={fit} />
      {heat?.map((h, i) => (
        <Circle key={i} center={[h.lat, h.lng]} radius={600 + h.count * 500}
          pathOptions={{ color: "var(--destructive)", fillColor: "var(--destructive)", fillOpacity: 0.15 + Math.min(h.count, 5) * 0.08, weight: 1 }} />
      ))}
      {markers.map((m) => (
        <Marker key={m.id} position={[m.lat, m.lng]} icon={iconFor(m, m.id === selectedId)}
          eventHandlers={{ click: () => onSelect?.(m.id) }} />
      ))}
      {pin && <Marker position={pin} icon={L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 34], html: `<div style="font-size:30px;line-height:1">📍</div>` })} />}
      {me && <Circle center={me} radius={120} pathOptions={{ color: "var(--sky)", fillColor: "var(--sky)", fillOpacity: 0.5 }} />}
    </MapContainer>
  );
}
