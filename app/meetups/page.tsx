"use client"

import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'
import { Meetup } from '@/lib/types'
import { addMeetup, getMeetups, removeMeetup } from '@/lib/storage'
import { v4 as uuidv4 } from 'uuid'

const MapView = dynamic(() => import('./shared/MapView'), { ssr: false })

export default function MeetupsPage() {
  const [meetups, setMeetups] = useState<Meetup[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [lat, setLat] = useState<number | ''>('')
  const [lng, setLng] = useState<number | ''>('')
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    (async () => setMeetups(await getMeetups()))()
  }, [])

  const center = useMemo(() => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      const qlat = url.searchParams.get('lat')
      const qlng = url.searchParams.get('lng')
      if (qlat && qlng) return [Number(qlat), Number(qlng)] as [number, number]
    }
    return [37.773972, -122.431297] as [number, number] // default SF
  }, [])

  async function addNewMeetup() {
    if (name && lat !== '' && lng !== '') {
      const m: Meetup = {
        id: uuidv4(),
        name: name.trim(),
        description: description.trim() || undefined,
        time: time || undefined,
        lat: Number(lat),
        lng: Number(lng),
      }
      await addMeetup(m)
      setMeetups(await getMeetups())
      setName(''); setDescription(''); setLat(''); setLng(''); setTime('')
    }
  }

  async function deleteMeetup(id: string) {
    await removeMeetup(id)
    setMeetups(await getMeetups())
  }

  function shareLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords
        const shareUrl = `${window.location.origin}/meetups?lat=${latitude.toFixed(6)}&lng=${longitude.toFixed(6)}`
        const data = { title: 'Meetup location', text: 'Join me here', url: shareUrl }
        if (navigator.share) {
          navigator.share(data)
        } else {
          navigator.clipboard.writeText(shareUrl)
          alert('Link copied to clipboard: ' + shareUrl)
        }
      })
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-4">
        <MapView
          center={center}
          meetups={meetups}
          onMapClick={(latlng) => { setLat(Number(latlng.lat.toFixed(6))); setLng(Number(latlng.lng.toFixed(6))) }}
        />
        <div className="card p-4 flex justify-between items-center">
          <div>
            <p className="text-sm text-zinc-300">Share your current location as a link</p>
          </div>
          <button className="btn btn-primary" onClick={shareLocation}>Share my location</button>
        </div>

        <div className="card p-4">
          <h2 className="font-semibold mb-3">Upcoming meetups</h2>
          {meetups.length === 0 && <p className="text-sm text-zinc-400">No meetups yet. Add one below.</p>}
          <ul className="divide-y divide-zinc-800">
            {meetups.map(m => (
              <li key={m.id} className="py-3 flex items-start justify-between">
                <div>
                  <p className="font-medium">{m.name}</p>
                  <p className="text-xs text-zinc-400">{m.lat.toFixed(5)}, {m.lng.toFixed(5)} {m.time ? `? ${new Date(m.time).toLocaleString()}` : ''}</p>
                  {m.description && <p className="text-sm mt-1">{m.description}</p>}
                </div>
                <button className="btn btn-outline text-xs" onClick={() => deleteMeetup(m.id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card p-6 space-y-3">
        <h2 className="font-semibold">Add a meetup</h2>
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Cars & Coffee" />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input h-24" value={description} onChange={e => setDescription(e.target.value)} placeholder="Parking lot near?" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Latitude</label>
            <input className="input" value={lat} onChange={e => setLat(e.target.value === '' ? '' : Number(e.target.value))} />
          </div>
          <div>
            <label className="label">Longitude</label>
            <input className="input" value={lng} onChange={e => setLng(e.target.value === '' ? '' : Number(e.target.value))} />
          </div>
        </div>
        <div>
          <label className="label">Time (optional)</label>
          <input type="datetime-local" className="input" value={time} onChange={e => setTime(e.target.value)} />
        </div>
        <div className="flex justify-end">
          <button className="btn btn-primary" onClick={addNewMeetup}>Add meetup</button>
        </div>
      </div>
    </div>
  )
}
