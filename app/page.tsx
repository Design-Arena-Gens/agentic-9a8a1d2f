"use client"

import { useEffect, useState } from 'react'
import { Post } from '@/lib/types'
import { getPosts, toggleLike } from '@/lib/storage'
import Link from 'next/link'

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      const p = await getPosts()
      setPosts(p)
      setLoading(false)
    })()
  }, [])

  async function onLike(id: string) {
    await toggleLike(id)
    setPosts(await getPosts())
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Community Feed</h1>
        <Link href="/create" className="btn btn-primary">Share your ride</Link>
      </div>

      {loading && <p className="text-zinc-400">Loading?</p>}
      {!loading && posts.length === 0 && (
        <div className="card p-6 text-center">
          <p className="mb-2 font-semibold">No posts yet</p>
          <p className="text-zinc-400 mb-4">Be the first to share your car or bike.</p>
          <Link href="/create" className="btn btn-primary">Create a post</Link>
        </div>
      )}

      <ul className="grid gap-4">
        {posts.map(post => (
          <li key={post.id} className="card overflow-hidden">
            {post.imageDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.imageDataUrl} alt={post.caption} className="w-full object-cover max-h-[520px]" />
            )}
            <div className="p-4 space-y-2">
              <p className="text-sm">{post.caption}</p>
              {post.vehicle && (
                <div className="text-xs text-zinc-300">
                  <span className="font-semibold">{post.vehicle.year ?? ''} {post.vehicle.make ?? ''} {post.vehicle.model ?? ''}</span>
                  {post.vehicle.specs?.horsepower && <span className="ml-2">{post.vehicle.specs.horsepower} hp</span>}
                  {post.vehicle.mods && post.vehicle.mods.length > 0 && (
                    <div className="mt-1 text-zinc-400">Mods: {post.vehicle.mods.slice(0, 5).join(', ')}{post.vehicle.mods.length > 5 ? '?' : ''}</div>
                  )}
                </div>
              )}
              <div className="flex items-center justify-between text-xs text-zinc-400 pt-2">
                <button onClick={() => onLike(post.id)} className="btn btn-outline px-2 py-1 text-xs">
                  ?? {post.likes ?? 0}
                </button>
                <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleString()}</time>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
