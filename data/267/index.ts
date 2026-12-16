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
import tripleIntegrals from './12.5-triple-integrals.json'
import tripleIntegralsCylindrical from './12.6-triple-integrals-in-cylindrical-coordinates.json'
import tripleIntegralsSpherical from './12.7-triple-integrals-in-spherical-coordinates.json'
import vectorFields from './13.1-vector-fields.json'
import lineIntegrals from './13.2-line-integrals.json'
import fundamentalTheoremLineIntegrals from './13.3-the-fundamental-theorem-of-line-integrals.json'
import greenTheorem from './13.4-greens-theorem.json'
import curlDivergence from './13.5-curl-and-divergence.json'
import parametricSurfacesArea from './13.6-parametric-surfaces-and-surface-area.json'
import surfaceIntegralsFlux from './13.7-surface-integrals-and-flux.json'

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
    ...tripleIntegrals,
    ...tripleIntegralsCylindrical,
    ...tripleIntegralsSpherical,
    ...vectorFields,
    ...lineIntegrals,
    ...fundamentalTheoremLineIntegrals,
    ...greenTheorem,
    ...curlDivergence,
    ...parametricSurfacesArea,
    ...surfaceIntegralsFlux
] as Question[]
