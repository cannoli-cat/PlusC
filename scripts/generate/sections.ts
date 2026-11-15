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
    {
        course: '267',
        id: '11.1',
        label: '§11.1. Multivariable Functions',
        topics: `- Evaluating a function of two or three variables at a point
- Domain of a function of two variables, described as a region of the plane (square roots, logarithms, denominators)
- Range of a function of two variables
- The equation of the level curve through a given point
- Shapes of level curves (lines, circles, ellipses, parabolas, hyperbolas) and whether they are equally spaced
- Matching a formula to a description in words of its graph or its level curves
- Reading contour maps described in words: what closely spaced or widely spaced contours mean
- Level surfaces of a function of three variables
- Reading values and trends from a table of values of f(x, y)
When a domain or a shape is the answer, use multiple-choice.`,
    },
    {
        course: '267',
        id: '11.3',
        label: '§11.3. Partial Derivatives',
        topics: `- First partial derivatives of functions of two or three variables (products, quotients, compositions, trig, exponential, logarithmic, and inverse trig functions, roots)
- Partial derivatives evaluated at a point
- Partial derivatives of a formula from science or geometry with several variables
- Second partial derivatives and mixed partials; Clairaut's theorem
- Implicit partial derivatives dz/dx and dz/dy for a surface given by an equation
- Signs of partial derivatives from a description of how a function changes
- Estimating a partial derivative from a table of values with difference quotients
Free-response answers can be expressions in the function's variables.`,
    },
    {
        course: '267',
        id: '11.4',
        label: '§11.4. Linearization and Tangent Planes',
        topics: `- Tangent plane to a surface z = f(x, y) at a point
- Linearization of a function at a point, and using it to approximate a nearby value
- Estimating nearby values from a function's value and partial derivatives at a point
- Total differential of a function of two or three variables
- Applications of differentials: estimating a small change, the volume of a thin layer of material, or the maximum error in a computed quantity from measurement errors
Ask for tangent planes as multiple-choice, or as the single coefficient or constant of z = ax + by + c.`,
    },
    {
        course: '267',
        id: '11.5',
        label: '§11.5. The Chain Rule and Implicit Derivatives',
        topics: `- Chain rule for z = f(x, y) where x and y depend on one variable t, and evaluating at a given t
- Chain rule with two independent variables s and t
- The general chain rule with more variables, using a tree diagram
- Chain rule using given values of the functions and their partial derivatives at a point
- Implicit differentiation dy/dx for a curve F(x, y) = 0, and the tangent line's slope at a point
- Implicit partial derivatives for a surface F(x, y, z) = 0
- Related rates with several changing quantities (geometric formulas, physical laws)`,
    },
    {
        course: '267',
        id: '11.6',
        label: '§11.6. Directional Derivatives and the Gradient Vector',
        topics: `- Gradient of a function of two or three variables, in general and at a point
- Directional derivative in the direction of a vector (normalizing first) or of an angle
- Maximum rate of change and the direction it occurs in; direction of fastest decrease; directions of zero change
- Finding the gradient from directional derivatives in two known directions
- Rate of change in a new direction from the maximum rate and its direction
- Steepest ascent on a surface: the direction to move and the slope or angle of the path
- Rate of change with respect to time for an object moving with a given velocity
- Tangent plane and normal line to a level surface F(x, y, z) = k
- The gradient is perpendicular to level curves; what level curves say about direction of travel
Gradients and direction vectors use multi-part with one blank per component. Ask for tangent planes and normal lines as multiple-choice.`,
    },
    {
        course: '267',
        id: '11.7',
        label: '§11.7. Minimum and Maximum Values',
        topics: `- Second derivatives test at a critical point from given values of the second partial derivatives
- Finding and classifying all critical points of a function
- The value of the discriminant D at a critical point
- Absolute maximum and minimum on a closed, bounded region (polygons, regions between curves, disks)
- Optimization: the point on a plane or surface closest to a given point, largest box under a constraint, minimizing cost or surface area
For a single point use multi-part with one blank per coordinate. For several points or classifications, use multiple-choice or select-all.`,
    },
    {
        course: '267',
        id: '12.1',
        label: '§12.1. Double Integrals over Rectangular Regions',
        topics: `- Riemann sums over a rectangle with given sample points (lower left, upper right, midpoints), from a formula or a table of values
- Evaluating a double integral using geometry (as the volume of a familiar solid)
- Iterated integrals over rectangles, including ones that need substitution or integration by parts
- Choosing the easier order of integration (Fubini's theorem)
- Separable integrands written as a product of two single integrals
- Volume of a solid under a surface over a rectangle
- Average value of a function over a rectangle`,
    },
    {
        course: '267',
        id: '12.2',
        label: '§12.2. Double Integrals over General Regions',
        topics: `- Iterated integrals with variable limits
- Double integrals over regions bounded by curves, described in words (type I and type II regions)
- Setting up the limits of integration for a region described in words
- Reversing the order of integration, including to evaluate an integral that cannot be done in the given order
- Combining a sum of two iterated integrals into one by reversing the order
- Volume of a solid bounded by planes, or under a surface and above a region
- Area of a region as a double integral
When the answer is a set-up integral, use multiple-choice.`,
    },
    {
        course: '267',
        id: '12.3',
        label: '§12.3. Double Integrals in Polar Coordinates',
        topics: `- Evaluating double integrals over disks, annuli, and sectors with polar coordinates
- Converting an iterated integral in rectangular coordinates to polar and evaluating it
- Volumes of solids with circular symmetry bounded by two surfaces
- Area of a region bounded by polar curves
- Setting up an iterated integral in polar coordinates for a region described in words
- Deciding whether rectangular or polar coordinates fit a region better
When the answer is a set-up integral, use multiple-choice. Free-response answers are numbers, not expressions in r or theta. Mass and center of mass belong to a later section that this course skips, so leave them out.`,
    },
]

export function findSection(course: string, id: string): SectionSpec | undefined {
    return sections.find(s => s.course === course && s.id === id)
}
