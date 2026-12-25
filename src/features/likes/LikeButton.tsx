import clsx from 'clsx'
import { useNavigate } from 'react-router'
import { Button } from '@/components/Button'
import { useAuth } from '@/features/auth/useAuth'
import { HeartIcon } from '@/components/Icons'
import { useMyLikedIds, useToggleLike } from './hooks'

type LikeButtonProps = {
  slug: string
  listingId: string
  likeCount: number
  size?: 'sm' | 'md'
}

export function LikeButton({ slug, listingId, likeCount, size = 'md' }: LikeButtonProps) {
  const navigate = useNavigate()
  const myLikes = useMyLikedIds()
  const toggleLike = useToggleLike(slug)

  const { isSignedIn } = useAuth()
  const likedIds = myLikes.data ?? []
  const isLiked = likedIds.includes(listingId)

  const handleClick = (event: React.MouseEvent) => {
    event.stopPropagation()
    if (!isSignedIn) {
      navigate('/login')
      return
    }
    toggleLike.mutate(!isLiked)
  }

  return (
    <Button
      variant="secondary"
      size={size}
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
