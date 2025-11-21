"use client"

import { useState } from 'react'
import { Vehicle } from '@/lib/types'
import { addPost } from '@/lib/storage'
import { resizeImageToDataUrl } from '@/lib/image'
import { v4 as uuidv4 } from 'uuid'
import { useRouter } from 'next/navigation'

export default function CreatePostPage() {
  const router = useRouter()
  const [caption, setCaption] = useState('')
  const [vehicle, setVehicle] = useState<Vehicle>({ id: uuidv4(), mods: [], specs: {} })
  const [modInput, setModInput] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function addMod() {
    const v = (modInput || '').trim()
    if (!v) return
    setVehicle(prev => ({ ...prev, mods: [...(prev.mods || []), v] }))
    setModInput('')
  }

  function removeMod(i: number) {
    setVehicle(prev => ({ ...prev, mods: (prev.mods || []).filter((_, idx) => idx !== i) }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)

    let imageDataUrl: string | undefined = undefined
    if (imageFile) {
      imageDataUrl = await resizeImageToDataUrl(imageFile, 1600, 0.82)
    }

    await addPost({
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      caption: caption.trim(),
      imageDataUrl,
      vehicle,
      likes: 0,
    })

    router.push('/')
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <form onSubmit={handleSubmit} className="md:col-span-2 card p-6 space-y-4">
        <h1 className="text-xl font-semibold">Create a post</h1>

        <div>
          <label className="label">Caption</label>
          <textarea className="input h-28" value={caption} onChange={e => setCaption(e.target.value)} placeholder="Tell us about your ride or mods" />
        </div>

        <div>
          <label className="label">Photo</label>
          <input
            type="file"
            accept="image/*"
            className="input file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-primary-600 file:text-white file:cursor-pointer"
            onChange={e => {
              const f = e.target.files?.[0] || null
              setImageFile(f)
              if (f) {
                const url = URL.createObjectURL(f)
                setImagePreview(url)
              } else {
                setImagePreview(null)
              }
            }}
          />
          {imagePreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imagePreview} alt="preview" className="mt-3 max-h-80 rounded-md" onLoad={() => imagePreview && URL.revokeObjectURL(imagePreview)} />
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Year</label>
            <input type="number" className="input" value={vehicle.year || ''} onChange={e => setVehicle(v => ({ ...v, year: Number(e.target.value) }))} />
          </div>
          <div>
            <label className="label">Make</label>
            <input className="input" value={vehicle.make || ''} onChange={e => setVehicle(v => ({ ...v, make: e.target.value }))} />
          </div>
          <div>
            <label className="label">Model</label>
            <input className="input" value={vehicle.model || ''} onChange={e => setVehicle(v => ({ ...v, model: e.target.value }))} />
          </div>
          <div>
            <label className="label">Color</label>
            <input className="input" value={vehicle.color || ''} onChange={e => setVehicle(v => ({ ...v, color: e.target.value }))} />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="label">Horsepower</label>
            <input type="number" className="input" value={vehicle.specs?.horsepower || ''} onChange={e => setVehicle(v => ({ ...v, specs: { ...(v.specs || {}), horsepower: Number(e.target.value) } }))} />
          </div>
          <div>
            <label className="label">Torque (Nm)</label>
            <input type="number" className="input" value={vehicle.specs?.torque || ''} onChange={e => setVehicle(v => ({ ...v, specs: { ...(v.specs || {}), torque: Number(e.target.value) } }))} />
          </div>
          <div>
            <label className="label">Engine</label>
            <input className="input" value={vehicle.specs?.engine || ''} onChange={e => setVehicle(v => ({ ...v, specs: { ...(v.specs || {}), engine: e.target.value } }))} />
          </div>
          <div>
            <label className="label">Transmission</label>
            <input className="input" value={vehicle.specs?.transmission || ''} onChange={e => setVehicle(v => ({ ...v, specs: { ...(v.specs || {}), transmission: e.target.value } }))} />
          </div>
          <div>
            <label className="label">Drivetrain</label>
            <input className="input" value={vehicle.specs?.drivetrain || ''} onChange={e => setVehicle(v => ({ ...v, specs: { ...(v.specs || {}), drivetrain: e.target.value } }))} />
          </div>
        </div>

        <div>
          <label className="label">Mods</label>
          <div className="flex gap-2">
            <input className="input" placeholder="Add a mod" value={modInput} onChange={e => setModInput(e.target.value)} onKeyDown={e => e.key === 'Enter' ? (e.preventDefault(), addMod()) : null} />
            <button type="button" className="btn btn-outline" onClick={addMod}>Add</button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {(vehicle.mods || []).map((m, i) => (
              <span key={i} className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-3 py-1 text-xs">
                {m}
                <button type="button" className="text-zinc-400 hover:text-zinc-200" onClick={() => removeMod(i)}>?</button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" className="btn btn-outline" onClick={() => router.push('/')}>Cancel</button>
          <button disabled={submitting} className="btn btn-primary">{submitting ? 'Posting?' : 'Post'}</button>
        </div>
      </form>

      <div className="card p-6 space-y-4">
        <h2 className="font-semibold">Tips</h2>
        <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1">
          <li>Photos are compressed on your device. No upload needed.</li>
          <li>Your data stays on your device until you export it.</li>
          <li>Add meetups to share locations with friends.</li>
        </ul>
      </div>
    </div>
  )
}
