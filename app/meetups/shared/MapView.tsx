"use client"

import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'
import type { Meetup } from '@/lib/types'

export default function MapView({ center, meetups, onMapClick }: {
  center: LatLngExpression
  meetups: Meetup[]
  onMapClick?: (latlng: { lat: number, lng: number }) => void
}) {
  return (
    <MapContainer center={center as LatLngExpression} zoom={12} scrollWheelZoom={true} className="w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {meetups.map(m => (
        <Marker key={m.id} position={[m.lat, m.lng]}>
          <Popup>
            <div className="space-y-1">
              <p className="font-semibold">{m.name}</p>
              {m.description && <p className="text-sm">{m.description}</p>}
              <p className="text-xs text-zinc-500">{m.lat.toFixed(5)}, {m.lng.toFixed(5)}</p>
            </div>
          </Popup>
        </Marker>
      ))}
      <ClickCapture onClick={onMapClick} />
    </MapContainer>
  )
}

function ClickCapture({ onClick }: { onClick?: (latlng: { lat: number, lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onClick?.(e.latlng)
    }
  })
  return null
}
