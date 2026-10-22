export interface SectionSpec {
    course: string
    id: string
    label: string
    topics: string
}

export const sections: SectionSpec[] = [
    {
        course: '267',
        id: '10.1',
        label: '§10.1. 3D Rectangular Coordinates',
        topics: `- Projections of a point onto the xy-, yz-, and xz-planes
- Distance from a point to a coordinate plane (the absolute value of one coordinate)
- Distance from a point to a coordinate axis (e.g. to the x-axis is sqrt(y^2 + z^2))
- Comparing several points: which is closest to / farthest from a coordinate plane, which lies on a plane
- Distance between two points; deciding whether three points are collinear by comparing the three pairwise distances
- Classifying linear equations in R^3 as a vertical plane, a horizontal plane, or neither (e.g. z = c vs x = c vs ax + by = c vs equations involving z and another variable)
- Equation of a sphere from its center and radius, from the endpoints of a diameter, or from its center and a point it passes through
- Largest sphere with a given center that fits inside the first octant (radius = smallest coordinate)
- Center and radius of a sphere by completing the square
- Intersection of a sphere with a plane like z = k (a circle: find its radius or equation)
- Inequality describing a solid ball
- Identifying a sphere's center and radius from an equation in expanded or standard form`,
    },
    {
        course: '267',
        id: '10.2',
        label: '§10.2. Vectors',
        topics: `- Vector arithmetic in 2D and 3D: sums, differences, scalar multiples, and linear combinations like 3a + 4b
- Magnitude of a vector; converting between i, j, k notation and component form
- The vector PQ from two points; deciding whether two vectors AB and PQ are equivalent
- Terminal point of a vector placed at a given initial point, and the reverse: initial point from the terminal point and the components
- Unit vector in the same direction as a vector, and in the opposite direction
- Vector with a given length in the same or opposite direction as a vector
- Solving a vector equation for an unknown vector
- Writing a vector as a linear combination of two given vectors (solve for the two scalars)
- Lengths of the diagonals of a parallelogram spanned by two vectors
- Displacement vectors and distances between two objects in 3D given their positions
- Relative velocity and resultant velocity: combining two velocity vectors; resultant speed and direction angle
- Navigation with wind or current: finding a heading or a required speed
- Statics: tensions in ropes or wires holding an object at rest (forces summing to zero)
- Vector relationships in a rectangular box described in words (which vector sums and differences are equal)
For angles, ask for an exact expression such as \\arctan(3/2) rather than a decimal. When a vector is the answer, use multi-part with one blank per component.`,
    },
    {
        course: '267',
        id: '10.3',
        label: '§10.3. The Dot Product',
        topics: `- Computing dot products and magnitudes from components or i, j, k notation
- Dot product from two magnitudes and the angle between the vectors
- Angle between two vectors
- Using the sign of the dot product to classify the angle as acute, obtuse, or right
- Deciding whether two vectors are parallel, orthogonal, or neither
- Finding an unknown parameter that makes two vectors orthogonal
- Finding a vector orthogonal to two given vectors using dot product equations
- Scalar projection and vector projection
- Splitting a vector into components parallel and perpendicular to another vector
- Expanding expressions with dot products using algebraic properties and given magnitudes
- Combining dot products with scalar multiplication in one expression
- Work done by a constant force: along a displacement between two points, or at an angle to the direction of motion
- Angles in 3D shapes found with dot products
- Comparing several vectors: which pairs are orthogonal, parallel, at an acute angle, or at an obtuse angle
- Sign of a dot product from a description of directions, without components
For angles, ask for an exact expression such as \\arccos(\\frac{1}{3}) rather than a decimal. When a vector is the answer, use multi-part with one blank per component.`,
    },
    {
        course: '267',
        id: '10.4',
        label: '§10.4. The Cross Product',
        topics: `- Computing cross products from components or i, j, k notation
- Direction of a cross product by the right-hand rule (up/down, into/out of the page) and its magnitude from |u||v|sin(theta)
- Cross products of parallel or opposite vectors, and of vectors described geometrically
- Unit vectors orthogonal to two given vectors
- Area of a parallelogram or triangle from vertices or edge vectors
- Distance from a point to a line through two points
- Scalar triple product: volume of a parallelepiped from four points, and testing whether vectors are coplanar
- Torque from a force and a position vector
- Algebraic properties of the cross product (anticommutativity, distributivity, a x a = 0)
When a vector is the answer, use multi-part with one blank per component.`,
    },
    {
        course: '267',
        id: '10.5',
        label: '§10.5. Equations of Lines and Planes',
        topics: `- Vector, parametric, and symmetric equations of a line from a point and a direction, or from two points
- Converting between vector and parametric forms; recognizing which equations describe the same line
- Line through a point parallel to a given line, or perpendicular to a given plane
- Where a line meets the coordinate planes, or a given plane
- Deciding whether two lines intersect, are parallel, or are skew; finding the intersection point
- Equation of a plane from a point and a normal vector, from three points, or from a point and a parallel plane
- Plane containing a given line and parallel to a given plane, or through a point and perpendicular to a line
- Parallel, perpendicular, or neither for two planes; the angle between two planes
- Line of intersection of two planes
- Distance from a point to a plane, and between parallel planes
- The set of points equidistant from two points (a plane)
- Reasoning about how lines and planes relate, using their direction and normal vectors
Lines and planes have many correct equations, so when the answer is a whole line or plane, use multiple-choice. Free-response and multi-part answers must be uniquely determined, such as an intersection point, a distance, an angle, or the constant term once the normal vector is fixed. Give angles as exact expressions like \\arccos(\\frac{1}{3}).`,
    },
    {
        course: '267',
        id: '10.7',
        label: '§10.7. Vector Functions',
        topics: `- Domain of a vector function
- Limits of vector functions, including ones that need L'Hospital's rule or a standard limit
- Which surface a space curve lies on; identifying a curve from its vector equation
- Parametrizing the curve of intersection of two surfaces, or a plane curve given as a graph
- Parametrizing a line segment between two points
- Center, radius, and plane of a circle traced by a vector function
- Derivatives of vector functions and the unit tangent vector at a point
- Tangent line to a space curve at a point
- Definite and indefinite integrals of vector functions
- Solving r'(t) = f(t) with an initial condition
Parametrizations are not unique, so ask for a whole parametrization only as multiple-choice. Free-response and multi-part answers can be derivatives, integrals, limits, and values at a specific t, written in terms of t where needed.`,
    },
    {
        course: '267',
        id: '10.8',
        label: '§10.8. Arc Length and TNB Frames',
        topics: `- Arc length of a space curve over an interval, especially when |r'(t)| simplifies to a perfect square or a constant
- Arc length between two given points on a curve (find the parameter values first)
- The arc length function s(t)
- Unit tangent vector T, unit normal vector N, and binormal vector B at a point
- Curvature of a space curve
For T, N, and B, use multi-part with one blank per component.`,
    },
    {
        course: '267',
        id: '10.9',
        label: '§10.9. Motion in Space',
        topics: `- Velocity, acceleration, and speed from a position function
- Position and velocity from acceleration with initial conditions
- The time when the speed is smallest or largest
- Force on a moving object from F = ma
- Projectile motion: range, maximum height, time of flight, and impact speed
- Uniform circular motion: velocity, centripetal acceleration and force, and their magnitudes
- Tangential and normal components of acceleration
Vector answers use multi-part with one blank per component; components may be expressions in t.`,
    },
]

export function findSection(course: string, id: string): SectionSpec | undefined {
    return sections.find(s => s.course === course && s.id === id)
}
