import { useContext } from 'react'
import BagContext from './BagContext.js'

export function useBag() {
  const bag = useContext(BagContext)
  if (!bag) throw new Error('useBag must be used inside BagProvider')
  return bag
}
