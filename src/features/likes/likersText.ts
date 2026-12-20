export function likersText(likeCount: number, likers: string[]) {
  if (likeCount === 0) return 'Be the first to like this place.'

  if (likers.length === 0) {
    return likeCount === 1 ? '1 person likes this.' : `${likeCount} people like this.`
  }

  const others = likeCount - likers.length
  if (others <= 0) return `Liked by ${joinNames(likers)}.`
  return `Liked by ${likers.join(', ')} and ${others} ${others === 1 ? 'other' : 'others'}.`
}

function joinNames(names: string[]) {
  if (names.length === 1) return names[0]
  const allButLast = names.slice(0, -1).join(', ')
  return `${allButLast} and ${names[names.length - 1]}`
}
