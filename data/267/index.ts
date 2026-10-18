import type { Question } from '../questions'
import rectangularCoords3D from './10.1-3d-rectangular-coordinates.json'
import vectors from './10.2-vectors.json'
import dotProduct from './10.3-the-dot-product.json'
import crossProduct from './10.4-the-cross-product.json'

export const questions267 = [
    ...rectangularCoords3D,
    ...vectors,
    ...dotProduct,
    ...crossProduct,
] as Question[]
