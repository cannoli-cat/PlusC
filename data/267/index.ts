import type { Question } from '../questions'
import rectangularCoords3D from './10.1-3d-rectangular-coordinates.json'
import vectors from './10.2-vectors.json'
import dotProduct from './10.3-the-dot-product.json'
import crossProduct from './10.4-the-cross-product.json'
import equationsOfLinesAndPlanes from './10.5-equations-of-lines-and-planes.json'
import vectorFunctions from './10.7-vector-functions.json'
import arcLengthAndTNBFrames from './10.8-arc-length-and-tnb-frames.json'
import motionInSpace from './10.9-motion-in-space.json'
import multivariableFunctions from './11.1-multivariable-functions.json'
import partialDerivatives from './11.3-partial-derivatives.json'
import linearizationTangentPlanes from './11.4-linearization-and-tangent-planes.json'
import chainRule from './11.5-the-chain-rule-and-implicit-derivatives.json'
import directionalDerivativesGradient from './11.6-directional-derivatives-and-the-gradient-vector.json'
import minimumMaximumValues from './11.7-minimum-and-maximum-values.json'
import doubleIntegralsRectangular from './12.1-double-integrals-over-rectangular-regions.json'
import doubleIntegralsGeneral from './12.2-double-integrals-over-general-regions.json'
import doubleIntegralsPolar from './12.3-double-integrals-in-polar-coordinates.json'

export const questions267 = [
    ...rectangularCoords3D,
    ...vectors,
    ...dotProduct,
    ...crossProduct,
    ...equationsOfLinesAndPlanes,
    ...vectorFunctions,
    ...arcLengthAndTNBFrames,
    ...motionInSpace,
    ...multivariableFunctions,
    ...partialDerivatives,
    ...linearizationTangentPlanes,
    ...chainRule,
    ...directionalDerivativesGradient,
    ...minimumMaximumValues,
    ...doubleIntegralsRectangular,
    ...doubleIntegralsGeneral,
    ...doubleIntegralsPolar,
] as Question[]
