import type { Journey } from '@/types/travel'
import { goldenTrianglePackages } from './packages/golden-triangle'
import { rajasthanPackages } from './packages/rajasthan'
import { wildlifePackages } from './packages/wildlife'
import { regionalPackages } from './packages/regional'

export const journeys: Journey[] = [
  ...goldenTrianglePackages,
  ...rajasthanPackages,
  ...wildlifePackages,
  ...regionalPackages,
]
