import { useMyLikedIds } from '@/features/likes/hooks'

export function useAuth() {
  const likedIds = useMyLikedIds()

  return {
    isLoading: likedIds.isPending,
    isSignedIn: likedIds.data != null,
  }
}
