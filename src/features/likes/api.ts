import { api } from '@/api/client'
import { ApiError } from '@/api/errors'

export type ListingLikes = {
  likeCount: number
  likers: string[]
}

export async function fetchListingLikes(slug: string): Promise<ListingLikes> {
  const { data, response } = await api.GET('/listings/{slug}/likes', { params: { path: { slug } } })

  if (!data) throw new ApiError('Could not load likes', response.status)

  return { likeCount: Number(data.likeCount), likers: data.likers }
}

export async function fetchMyLikedIds(): Promise<string[] | null> {
  const { data, response } = await api.GET('/me/likes/ids')

  if (response.status === 401) return null
  if (!data) throw new ApiError('Could not load your likes', response.status)

  return data
}

export async function likeListing(slug: string) {
  const { response } = await api.POST('/listings/{slug}/like', { params: { path: { slug } } })
  if (!response.ok) throw new ApiError('Could not like this place', response.status)
}

export async function unlikeListing(slug: string) {
  const { response } = await api.DELETE('/listings/{slug}/like', { params: { path: { slug } } })
  if (!response.ok) throw new ApiError('Could not remove your like', response.status)
}
