import clsx from 'clsx'
import { useNavigate } from 'react-router'
import { Button } from '@/components/Button'
import { HeartIcon } from '@/components/Icons'
import { useMyLikedIds, useToggleLike } from './hooks'

type LikeButtonProps = {
  slug: string
  listingId: string
  likeCount: number
}

export function LikeButton({ slug, listingId, likeCount }: LikeButtonProps) {
  const navigate = useNavigate()
  const myLikes = useMyLikedIds()
  const toggleLike = useToggleLike(slug)

  const likedIds = myLikes.data ?? null
  const isSignedIn = likedIds !== null
  const isLiked = likedIds !== null && likedIds.includes(listingId)

  const handleClick = () => {
    if (!isSignedIn) {
      navigate('/login')
      return
    }
    toggleLike.mutate(!isLiked)
  }

  return (
    <Button
      variant="secondary"
      aria-pressed={isLiked}
      aria-label={isLiked ? 'Remove your like' : 'Like this place'}
      loading={toggleLike.isPending}
      onClick={handleClick}
    >
      <HeartIcon className={clsx('size-4', isLiked && 'fill-current')} />
      {likeCount}
    </Button>
  )
}
