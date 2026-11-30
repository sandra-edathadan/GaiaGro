import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { places, placeTypes, type PlaceType } from "@/lib/data";

const hex: Record<PlaceType, string> = { hotel: "#3f9a3a", attraction: "#e3c23a", refill: "#4a8fd1", district: "#9a4fb5" };

export default function EcoMap({ active }: { active: PlaceType[] }) {
  return (
    <MapContainer center={[25.1, 55.25]} zoom={10} scrollWheelZoom className="h-full w-full">
      <TileLayer attribution="© OpenStreetMap contributors" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {places.filter((p) => active.includes(p.type)).map((p) => (
        <CircleMarker key={p.id} center={[p.lat, p.lng]} radius={10}
          pathOptions={{ color: "#2b2420", weight: 2, fillColor: hex[p.type], fillOpacity: 0.95 }}>
          <Popup>
            <strong>{p.name}</strong><br />
            <em>{placeTypes[p.type].label}</em><br />{p.blurb}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
