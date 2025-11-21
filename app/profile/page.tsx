"use client"

import { useEffect, useState } from 'react'
import { Profile, Vehicle } from '@/lib/types'
import { getProfile, saveProfile } from '@/lib/storage'

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({ garage: [] })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    (async () => {
      const p = await getProfile()
      if (p) setProfile(p)
    })()
  }, [])

  function addVehicle() {
    setProfile(p => ({ ...p, garage: [...(p.garage || []), { id: crypto.randomUUID(), mods: [], specs: {} }] }))
  }

  function updateVehicle(i: number, patch: Partial<Vehicle>) {
    setProfile(p => ({
      ...p,
      garage: (p.garage || []).map((v, idx) => idx === i ? { ...v, ...patch, specs: { ...v.specs, ...patch.specs } } : v)
    }))
  }

  function removeVehicle(i: number) {
    setProfile(p => ({ ...p, garage: (p.garage || []).filter((_, idx) => idx !== i) }))
  }

  async function save() {
    setSaving(true)
    await saveProfile(profile)
    setSaving(false)
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 card p-6 space-y-4">
        <h1 className="text-xl font-semibold">Your profile</h1>
        <div>
          <label className="label">Name</label>
          <input className="input" value={profile.name || ''} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
        </div>
        <div>
          <label className="label">Bio</label>
          <textarea className="input h-24" value={profile.bio || ''} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
        </div>

        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Garage</h2>
          <button className="btn btn-outline" onClick={addVehicle}>Add vehicle</button>
        </div>

        <div className="space-y-4">
          {(profile.garage || []).map((v, i) => (
            <div key={v.id} className="card p-4">
              <div className="grid md:grid-cols-4 gap-3">
                <input className="input" placeholder="Year" value={v.year || ''} onChange={e => updateVehicle(i, { year: Number(e.target.value) })} />
                <input className="input" placeholder="Make" value={v.make || ''} onChange={e => updateVehicle(i, { make: e.target.value })} />
                <input className="input" placeholder="Model" value={v.model || ''} onChange={e => updateVehicle(i, { model: e.target.value })} />
                <input className="input" placeholder="Color" value={v.color || ''} onChange={e => updateVehicle(i, { color: e.target.value })} />
                <input className="input" placeholder="Engine" value={v.specs?.engine || ''} onChange={e => updateVehicle(i, { specs: { engine: e.target.value } as any })} />
                <input className="input" placeholder="Horsepower" value={v.specs?.horsepower || ''} onChange={e => updateVehicle(i, { specs: { horsepower: Number(e.target.value) } as any })} />
                <input className="input" placeholder="Transmission" value={v.specs?.transmission || ''} onChange={e => updateVehicle(i, { specs: { transmission: e.target.value } as any })} />
                <input className="input" placeholder="Drivetrain" value={v.specs?.drivetrain || ''} onChange={e => updateVehicle(i, { specs: { drivetrain: e.target.value } as any })} />
              </div>
              <div className="flex justify-end mt-3">
                <button className="btn btn-outline" onClick={() => removeVehicle(i)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button disabled={saving} className="btn btn-primary" onClick={save}>{saving ? 'Saving?' : 'Save profile'}</button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-2">Privacy</h2>
        <p className="text-sm text-zinc-300">Your profile and posts are stored locally on your device. You can export your data at any time.</p>
      </div>
    </div>
  )
}
