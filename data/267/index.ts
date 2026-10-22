import type { Question } from '../questions'
import rectangularCoords3D from './10.1-3d-rectangular-coordinates.json'
import vectors from './10.2-vectors.json'
import dotProduct from './10.3-the-dot-product.json'
import crossProduct from './10.4-the-cross-product.json'
import equationsOfLinesAndPlanes from './10.5-equations-of-lines-and-planes.json'
import vectorFunctions from './10.7-vector-functions.json'
import arcLengthAndTNBFrames from './10.8-arc-length-and-tnb-frames.json'
import motionInSpace from './10.9-motion-in-space.json'

export const questions267 = [
    ...rectangularCoords3D,
    ...vectors,
    ...dotProduct,
    ...crossProduct,
    ...equationsOfLinesAndPlanes,
    ...vectorFunctions,
    ...arcLengthAndTNBFrames,
    ...motionInSpace,
] as Question[]
