"""Build the orchard's geometry with Blender 5.2 in a fresh background session.

blender -b --factory-startup --python-exit-code 1 -P scripts/build_apple_tree.py -- docs/assets/seasons/apple-tree.glb /tmp/apple-tree.blend

The GLB contains reusable parts plus fruiting spur coordinates. The optional
.blend includes the assembled tree with four seasonal keyframes as well as the individual parts.
"""

import random
import sys
from itertools import pairwise
from math import cos, hypot, pi, sin, sqrt, tau
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector, noise

# Lay out paths in the gallery camera's Y-up frame. Convert once on mesh creation.
V = Vector
UP = V((0, 1, 0))
rng = random.Random(9181)
uniform = rng.uniform
noise.seed_set(614)
args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
if not bpy.app.background or not args or not args[0].endswith(".glb"):
    raise ValueError("Run in background mode and supply a .glb output path")
if len(args) > 1 and not args[1].endswith(".blend"):
    raise ValueError("Expected a .blend path for the optional source file")
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
parts = bpy.data.collections.new("01 | Orchard components")
scene.collection.children.link(parts)


def native(p):
    x, y, z = p
    return x, -z, y


def material(name, color, roughness=0.74):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = mat.diffuse_color
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


def make(name, verts, faces, mat, uv=None, collection=parts):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([native(v) for v in verts], [], faces)
    mesh.update()
    mesh.polygons.foreach_set("use_smooth", [True] * len(faces))
    if uv:
        layer = mesh.uv_layers.new()
        for loop in mesh.loops:
            layer.uv[loop.index].vector = uv[loop.vertex_index]
    mesh.materials.append(mat)
    ob = bpy.data.objects.new(name, mesh)
    collection.objects.link(ob)
    return ob


def path(points, steps=4):
    """Cubic interpolant through the knots, including the taper radius."""
    knots = [V(p) for p in points]
    result = []
    for i, (a, b) in enumerate(pairwise(knots)):
        va = (b - knots[max(0, i - 1)]) * 0.48
        vb = (knots[min(i + 2, len(knots) - 1)] - a) * 0.48
        for j in range(steps):
            t = j / steps
            result.append(a.lerp(b, t * t * (3 - 2 * t)) + (va * (1 - t) - vb * t) * t * (1 - t))
    return result + [knots[-1]]


class Wood:
    def __init__(self):
        self.verts, self.faces = [], []

    def add(self, points, sides=6, steps=2, ridge=0.035):
        rings = path(points, steps)
        normal = None
        offset = uniform(0, tau)
        start = len(self.verts)
        for k, knot in enumerate(rings):
            tangent = (rings[min(k + 1, len(rings) - 1)] - rings[max(k - 1, 0)]).xyz.normalized()
            if normal is None:
                normal = tangent.orthogonal().normalized()
            across = tangent.cross(normal).normalized()
            normal = across.cross(tangent)
            for j in range(sides):
                a = j * tau / sides
                grain = sin(a * 5 + offset + k * 0.13) + 0.58 * sin(9 * a - k * 0.16) + 0.27 * cos(16 * a + offset)
                r = knot.w * (1 + ridge * grain)
                idx = len(self.verts)
                self.verts.append(knot.xyz + (normal * cos(a) + across * sin(a)) * r)
                if k:
                    nxt = idx + 1 if j + 1 < sides else idx + 1 - sides
                    self.faces.append((idx - sides, nxt - sides, nxt, idx))
        self.faces += [
            tuple(reversed(range(start, start + sides))),
            tuple(range(len(self.verts) - sides, len(self.verts))),
        ]


# An old, outward-trained apple. Broad root collar, low west scaffold, a taller
# eastern leader and a window of negative space in the crotch of the tree.
heart = Wood()
leader = [
    (0.0, -0.19, 0, 0.48),
    (-0.05, 0.15, 0.01, 0.345),
    (-0.064, 0.4, 0.054, 0.276),
    (0.03, 0.79, 0.08, 0.226),
    (0.065, 1.05, 0.046, 0.224),
    (-0.052, 1.32, 0.025, 0.245),
    (-0.137, 1.55, 0.01, 0.195),
    (-0.024, 1.96, -0.055, 0.172),
    (0.21, 2.33, -0.096, 0.164),
    (0.24, 2.67, -0.19, 0.124),
    (0.081, 3.11, -0.158, 0.113),
    (0.094, 3.37, -0.084, 0.095),
    (-0.11, 3.62, 0.02, 0.077),
    (-0.14, 3.96, 0.16, 0.06),
    (-0.023, 4.32, 0.186, 0.045),
    (-0.10, 4.56, 0.17, 0.035),
    (-0.03, 4.85, 0.226, 0.018),
]
heart.add(leader, 32, 5, 0.084)
for i in range(10):
    a = tau * i / 10 + uniform(-0.19, 0.19)
    reach = uniform(0.69, 1.41)

    def root(t, h, r, a=a, reach=reach, i=i):
        b = a + 0.16 * sin(6 * t + i)
        return (t * reach * cos(b) - 0.04, h, t * reach * sin(b), r)

    heart.add(
        [
            root(0.03, uniform(0.37, 0.66), 0.16),
            root(0.26, 0.18, 0.134),
            root(0.48, uniform(0.024, 0.078), 0.082),
            root(0.77, -0.002, 0.053),
            root(1, -0.083, 0.017),
        ],
        14,
        4,
        0.092,
    )

# Curvature and girth of each scaffold are independent of leaf distribution.
# fmt: off
arms = [
    (5,.164,[(-.47,1.51,.15),(-.83,1.75,.35),(-1.28,1.85,.44),(-1.76,1.9,.54),(-2.21,2.17,.56),(-2.72,2.21,.39)]),
    (7,.139,[(.48,2.06,.18),(.91,2.27,.39),(1.36,2.29,.71),(1.85,2.24,.94),(2.26,2.39,1.06),(2.69,2.34,1.05)]),
    (6,.126,[(-.19,1.97,-.58),(-.23,2.13,-1.11),(-.02,2.33,-1.65),(.59,2.53,-2.33),(.82,2.81,-2.59)]),
    (8,.113,[(.12,2.63,.57),(-.28,2.85,1.07),(-.44,2.91,1.56),(-.42,2.8,2.07),(-.66,2.89,2.52)]),
    (10,.104,[(-.43,3.2,-.61),(-.98,3.34,-.99),(-1.39,3.51,-1.35),(-1.98,3.59,-1.65)]),
    (8,.127,[(.69,2.74,-.28),(1.12,3.19,-.48),(1.56,3.43,-.63),(1.93,3.65,-.79),(2.32,3.99,-.74)]),
    (9,.102,[(-.21,2.91,.073),(-.78,3.29,.14),(-1.31,3.53,.43),(-1.83,3.62,.48),(-2.32,3.86,.35)]),
    (11,.093,[(.39,3.67,.41),(.68,3.97,.78),(1.29,4.27,1.01),(1.86,4.29,1.22)]),
    (12,.071,[(-.21,3.89,-.57),(-.52,4.26,-1.14),(-.51,4.58,-1.66)]),
    (13,.069,[(-.54,4.29,.38),(-.94,4.62,.78),(-1.46,4.89,.92)]),
    (14,.052,[(.32,4.63,-.13),(.87,4.98,-.47),(1.18,5.13,-.61)]),
    (15,.049,[(-.35,4.93,.41),(-.38,5.31,.57)]),
]
# fmt: on
twigs = Wood()
for joint, radius, route in arms:
    line = [leader[joint][:3], *route]
    knots = [(*p, 0.018 + (radius - 0.018) * (1 - i / len(route)) ** 1.17) for i, p in enumerate(line)]
    heart.add(knots, 16, 4, 0.068)
    twigs.add(knots[-2:], 8, 4)

# Healed pruning stubs and burls merge into the branch collars during remeshing.
for origin, end, r in [
    (3, (-0.152, 1.03, 0.271), 0.119),
    (6, (0.009, 1.67, 0.216), 0.092),
    (7, (-0.32, 2.17, -0.16), 0.11),
    (10, (0.22, 3.26, 0.02), 0.084),
]:
    heart.add([(*leader[origin][:3], r * 1.23), (*end, r * 0.76)], 16, 4, 0.064)

bark = material("Malus | furrowed bark", (0.133, 0.071, 0.047))
trunk = make("Heartwood", heart.verts, heart.faces, bark)
bpy.context.view_layer.objects.active = trunk
trunk.select_set(True)
trunk.data.remesh_voxel_size = 0.016
bpy.ops.object.voxel_remesh()
smooth = trunk.modifiers.new("Branch collars", "SMOOTH")
smooth.iterations = 5
smooth.factor = 0.64
bpy.ops.object.modifier_apply(modifier=smooth.name)
normals = [v.normal.copy() for v in trunk.data.vertices]
for vert, normal in zip(trunk.data.vertices, normals):
    x, y, z = vert.co
    n = noise.noise(V((x * 19, y * 19, z * 4))) + 0.43 * noise.noise(vert.co * 37)
    vert.co += normal * n * (0.006 + 0.016 * max(0, 1 - hypot(x, y)))
dec = trunk.modifiers.new("Retain relief", "DECIMATE")
dec.ratio = min(1, 27500 / (2 * len(trunk.data.polygons)))
bpy.ops.object.modifier_apply(modifier=dec.name)
bpy.ops.object.shade_smooth()
print("Heartwood", len(trunk.data.vertices))

# Keep the tips of the fruit-bearing shoots as attachment points in the GLB.
sites = []


def lateral(a, b, radius):
    mid = a.lerp(b, 0.51) + V((uniform(-0.14, 0.14), uniform(-0.16, 0.14), uniform(-0.17, 0.17)))
    knots = [(*a, radius), (*mid, radius * 0.59), (*b, 0.005)]
    twigs.add(knots)
    spine = path(knots, 2)
    axis = (b - a).normalized()
    side = axis.cross(UP).normalized()
    count = rng.randint(5, 8)
    start = uniform(0, tau)
    for i in range(count):
        u = (i + 0.41) * 4 / count
        origin = spine[int(u)].xyz.lerp(spine[int(u) + 1].xyz, u % 1)
        phase = start + i * 2.39996
        growth = (axis * uniform(0.27, 0.76) + side * cos(phase) + UP * (0.47 + 0.68 * sin(phase))).normalized()
        length = uniform(0.2, 0.74)
        end = origin + growth * length
        bend = origin.lerp(end, 0.44) + V((uniform(-0.113, 0.113), -0.146, uniform(-0.124, 0.124))) * length
        shoot = [(*origin, uniform(0.012, 0.022)), (*bend, 0.009), (*end, 0.0026)]
        twigs.add(shoot, 4, 2)
        sites.extend([(bend, growth, 0.82), (end, growth, 1)])
        if length > 0.46:
            sites.append((path(shoot, 2)[3].xyz, growth, 0.93))
    sites.append((b, axis, 0.98))


for joint, _, route in arms:
    out = V((route[-1][0], 0, route[-1][2])).normalized()
    side = out.cross(UP)
    for i, pos in enumerate(route):
        for j in range(1 if i == 0 else 2):
            a = V(pos)
            sign = (-1) ** (i + j)
            b = a + out * uniform(0.17, 0.65) + side * sign * uniform(0.28, 1.01)
            b.y += uniform(0.16, 1.09) - (0.48 if j and i >= 2 else 0)
            if b.y > 5.49:
                b.y = uniform(5.32, 5.55)
            size = max(1, hypot(b.x, b.z) / 3.06)
            b.x /= size
            b.z /= size
            lateral(a, b, 0.041 if not i else 0.032)
lateral(V(leader[-1][:3]), V((0.48, 5.64, 0.12)), 0.029)
lateral(V(leader[-2][:3]), V((-0.63, 5.56, -0.34)), 0.041)
boughs = make("Boughs", twigs.verts, twigs.faces, bark)
boughs["spurs"] = [round(t * 10000) for p, d, v in sites for t in (*p, *d, v)]
# Keep bearing spurs apart. Favour pendant fruit at the canopy perimeter.
bearing = []
for i, (p, _, v) in enumerate(sites):
    if v < 0.86 or not 1.88 < p.y < 5.52 or hypot(p.x, p.z) < 1.12:
        continue
    if rng.random() < 0.27 and all((p - sites[j][0]).length > 0.706 for j in bearing):
        bearing.append(i)
boughs["bearing"] = bearing
print("Spurs / apples", len(sites), len(bearing))

# Tapered midrib, curved blade and a slight serration at the margin.
verts, faces, uv = [], [], []
for i in range(13):
    u = i / 12
    width = 0.011 + 0.28 * sin(pi * u) ** 0.84 * (1.16 - 0.29 * u) * (1 if i % 2 else 0.94)
    for side in (-1, 0, 1):
        x = side * width
        verts.append(
            (x + 0.027 * sin(6 * u), u, abs(x) * 0.41 + 0.071 * sin(4.5 * u) - 0.13 * u * u + x * u * 0.45)
        )
        uv.append((0.5 + side * 0.5, u))
        k = len(verts) - 1
        if i and side != -1:
            faces.append((k - 4, k - 3, k, k - 1))
leaf = make("Leaf", verts, faces, material("Malus | leaf", (0.179, 0.318, 0.04)), uv)

# Petals curve away from the receptacle. The last UV strip addresses the anthers.
verts, faces, uv = [], [], []
for i in range(5):
    a = i * tau / 5
    for j, (height, width) in enumerate(
        ((0.0, 0.013), (0.16, 0.107), (0.362, 0.168), (0.462, 0.115), (0.50, 0.027))
    ):
        for side in (-1, 0, 1):
            x, y = width * side, height - 0.04 * abs(side) * j / 4
            verts.append(
                (
                    x * cos(a) - y * sin(a),
                    x * sin(a) + y * cos(a),
                    0.42 * y * y + 0.26 * abs(x) + x * 0.14 + i * 0.002,
                )
            )
            uv.append((0.5 + side * 0.5, j / 4))
            k = len(verts) - 1
            if j and side != -1:
                faces.append((k - 4, k - 3, k, k - 1))
for i in range(10):
    a = i * 2.4
    r = 0.104 if i % 2 else 0.068
    h = 0.118 if i % 2 else 0.153
    tip = V((r * cos(a), r * sin(a), h))
    dx = V((-0.022 * sin(a), 0.022 * cos(a), 0))
    dy = V((0.019 * cos(a), 0.019 * sin(a), 0.014))
    k = len(verts)
    verts.extend([(0, 0, 0), tip - dx * 0.36, tip + dx * 0.36, tip - dy, tip + dx, tip + dy, tip - dx])
    faces.extend([(k, k + 1, k + 2), (k + 3, k + 4, k + 5, k + 6)])
    uv.extend([(1.3, 0.1)] * 3 + [(1.3, 0.9)] * 4)
bloom = make("Bloom", verts, faces, material("Malus | pearl", (0.96, 0.786, 0.718)), uv)

# Five lobes, sunken calyx and a deep well centred on the curved stem.
verts, faces, uv = [], [], []
profile = [
    (0.001, -0.66),
    (0.23, -0.785),
    (0.49, -0.81),
    (0.7, -0.67),
    (0.916, -0.21),
    (0.993, 0.22),
    (0.91, 0.625),
    (0.727, 0.818),
    (0.507, 0.864),
    (0.31, 0.778),
    (0.17, 0.624),
    (0.001, 0.49),
]
sections = path(profile, 3)
for i, (radius, h) in enumerate(sections):
    for j in range(41):
        a = j * tau / 40
        ripple = cos(5 * a + h * 0.29)
        r = radius * (1 + 0.048 * ripple * h * h + 0.014 * sin(a * 3 + 0.48))
        verts.append((sin(a) * r, h - 1.52 + 0.054 * ripple * abs(h) ** 3 + 0.026 * sin(a) * radius, cos(a) * r))
        uv.append((j / 40, i / (len(sections) - 1)))
        k = len(verts) - 1
        if i and j:
            faces.append((k - 42, k - 41, k, k - 1))
fruit = make("Apple", verts, faces, material("Malus | carmine", (0.684, 0.024, 0.018), 0.32), uv)
stem = Wood()
stem.add(
    [(0.0, -1.17, 0, 0.07), (0.034, -0.68, -0.013, 0.047), (-0.051, -0.28, 0.028, 0.044), (0, 0, 0, 0.056)], 8, 3
)
stalk = make("Stalk", stem.verts, stem.faces, material("Malus | stem", (0.082, 0.042, 0.013)))

# A few low fieldstones around the root collar. Give each an uneven crown.
verts, faces = [], []
pebbles = random.Random(608)
for x, z, r in [
    (-1.18, 0.33, 0.367),
    (-0.81, 0.57, 0.171),
    (-1.52, 0.24, 0.13),
    (-1.34, 0.71, 0.102),
    (0.86, 0.58, 0.17),
    (1.14, 0.65, 0.097),
    (0.64, 0.74, 0.08),
    (1.73, -0.86, 0.264),
    (1.54, -0.79, 0.14),
    (0.38, -1.06, 0.218),
    (-0.21, 1.64, 0.089),
    (-0.42, 1.69, 0.065),
]:
    start = len(verts)
    for k, (w, y) in enumerate([(0.88, -0.35), (1, 0.178), (0.71, 0.55), (0.36, 0.714)]):
        for j in range(9):
            a = tau * j / 9 + 0.37 * k
            reach = w * pebbles.uniform(0.86, 1.16)
            verts.append(
                (
                    x + r * (reach * cos(a) + 0.14 * y),
                    r * (y + pebbles.uniform(-0.072, 0.072)),
                    z + 0.88 * r * reach * sin(a),
                )
            )
            if k:
                i = start + (k - 1) * 9 + j
                nxt = start + (k - 1) * 9 + (j + 1) % 9
                faces.append((i, i + 9, nxt + 9, nxt))
    faces.append(tuple(reversed(range(start + 27, start + 36))))
rock = make("Fieldstones", verts, faces, material("Granite | moss", (0.173, 0.167, 0.126)))

# Export only the master geometry. Runtime instances share it across all seasons.
bpy.ops.export_scene.gltf(
    filepath=str(Path(args[0]).resolve()),
    export_format="GLB",
    export_extras=True,
    export_animations=False,
    export_yup=True,
)


if len(args) < 2:
    sys.exit(0)

# Native Blender study: keep the master parts editable. A single edit to the
# leaf or flower flows through to every instance in the crown.


def group(name):
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    return collection


tree = group("02 | 一树四季 · Malus")
ground = group("03 | 草坡 · Meadow")
studio = group("04 | 摄影棚 · Studio")
for obj in (boughs, trunk, rock):
    parts.objects.unlink(obj)
    tree.objects.link(obj)
parts.hide_render = True
parts.hide_viewport = True
frames = (1, 61, 121, 181, 241)
scene.frame_end = frames[-1]
for f, label in zip(frames, ["春 · Bloom", "夏 · Fruit set", "秋 · Harvest", "冬 · Dormancy", "春 · Bloom"]):
    scene.timeline_markers.new(label, frame=f)


def animate(socket, values):
    for f, val in zip(frames, values + values[:1]):
        socket.default_value = val
        socket.keyframe_insert("default_value", frame=f)


def palette(mat, colors):
    rgba = [(*c, 1) for c in colors]
    animate(mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"], rgba)
    for f, c in zip(frames, rgba + rgba[:1]):
        mat.diffuse_color = c
        mat.keyframe_insert("diffuse_color", frame=f)


def scatter(name, master, placements, scales):
    points = make(name, [p for p, rot, r in placements], [], master.data.materials[0], collection=tree)
    for attr, values in (
        ("angle", [rot for _, rot, _ in placements]),
        ("size", [(r, r, r) for _, _, r in placements]),
    ):
        data = points.data.attributes.new(attr, "FLOAT_VECTOR", "POINT")
        data.data.foreach_set("vector", [v for value in values for v in value])
    graph = bpy.data.node_groups.new(name, "GeometryNodeTree")
    graph.interface.new_socket(name="Geometry", in_out="INPUT", socket_type="NodeSocketGeometry")
    graph.interface.new_socket(name="Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")

    def node(kind, x, y):
        ob = graph.nodes.new(kind)
        ob.location = x, y
        return ob

    def attribute(key, y):
        attr = node("GeometryNodeInputNamedAttribute", -560, y)
        attr.data_type = "FLOAT_VECTOR"
        attr.inputs["Name"].default_value = key
        return attr.outputs["Attribute"]

    source = node("GeometryNodeObjectInfo", -330, 40)
    source.inputs["Object"].default_value = master
    dup = node("GeometryNodeInstanceOnPoints", 0, 90)
    wire = graph.links.new
    wire(node("NodeGroupInput", -560, 200).outputs[0], dup.inputs["Points"])
    wire(source.outputs["Geometry"], dup.inputs["Instance"])
    wire(attribute("angle", -100), dup.inputs["Rotation"])
    scale = node("ShaderNodeVectorMath", -270, -300)
    scale.operation = "SCALE"
    scale.label = "Seasonal growth"
    wire(attribute("size", -340), scale.inputs[0])
    animate(scale.inputs["Scale"], scales)
    wire(scale.outputs[0], dup.inputs["Scale"])
    wire(dup.outputs[0], node("NodeGroupOutput", 260, 60).inputs[0])
    points.modifiers.new(name, "NODES").node_group = graph


leaves, flowers, apples = [], [], []
for idx, (p, axis, vigor) in enumerate(sites):
    angle = uniform(0, tau)
    for i in range(5):
        a = angle + i * 2.4
        d = (V((cos(a), uniform(-0.38, 0.74), sin(a))) + axis * 0.57).normalized()
        side = d.cross(UP).normalized()
        normal = side.cross(d)
        mat = Matrix([native(side), native(-normal), native(d)]).transposed()
        orient = (mat @ Matrix.Rotation(uniform(-1.15, 1.15), 3, "Z")).to_euler()
        leaves.append((p, orient, uniform(0.21, 0.35) * vigor))
    if idx in bearing:
        apples.append((p, Euler((uniform(-0.15, 0.15), uniform(-0.18, 0.18), angle)), uniform(0.105, 0.149)))
    if idx in bearing or rng.random() > 0.22:
        for i in range(4):
            a = angle + i * tau / 3
            site = p + axis * 0.043 + V((cos(a) * 0.081, 0.052, sin(a) * 0.081)) * (1 if i else 0.18)
            flowers.append(
                (site, Euler((uniform(-0.1, 1.34), uniform(-0.8, 0.8), a)), uniform(0.12, 0.196) * vigor)
            )
scatter("叶 | Leaf canopy", leaf, leaves, [0.57, 1, 0.91, 0])
scatter("花 | Blossom clusters", bloom, flowers, [1, 0, 0, 0])
scatter("果 | Apples", fruit, apples, [0, 0.55, 1, 0])
scatter("蒂 | Stems", stalk, apples, [0, 0.55, 1, 0])
litter = []
for j in range(93):
    a = uniform(0, tau)
    r = uniform(0.87, 2.45)
    litter.append(
        (
            (r * cos(a), uniform(0.061, 0.103), r * sin(a)),
            Euler((pi / 2 + uniform(-0.17, 0.17), 0, uniform(0, tau))),
            uniform(0.124, 0.284),
        )
    )
scatter("落叶 | Windfall", leaf, litter, [0, 0, 1, 0])
palette(
    leaf.active_material, [(0.38, 0.578, 0.078), (0.11, 0.275, 0.018), (0.648, 0.333, 0.031), (0.35, 0.129, 0.02)]
)
palette(
    fruit.active_material, [(0.195, 0.31, 0.04), (0.38, 0.57, 0.052), (0.697, 0.023, 0.009), (0.465, 0.043, 0.008)]
)


# Native materials have their own light response; the web viewer shades the GLB with GLSL.
def grain(mat, scale, strength):
    graph = mat.node_tree
    tex = graph.nodes.new("ShaderNodeTexNoise")
    tex.location = -730, 0
    tex.inputs["Scale"].default_value = scale
    tex.inputs["Detail"].default_value = 4
    bump = graph.nodes.new("ShaderNodeBump")
    bump.location = -290, -220
    bump.inputs["Distance"].default_value = 0.048
    bump.inputs["Strength"].default_value = strength
    graph.links.new(tex.outputs["Fac"], bump.inputs["Height"])
    graph.links.new(bump.outputs["Normal"], graph.nodes["Principled BSDF"].inputs["Normal"])
    return tex


texture = grain(bark, 37, 0.69)
ramp = bark.node_tree.nodes.new("ShaderNodeValToRGB")
ramp.location = -418, 130
ramp.color_ramp.elements[0].position = 0.32
ramp.color_ramp.elements[0].color = (0.039, 0.015, 0.009, 1)
ramp.color_ramp.elements[1].position = 0.7
ramp.color_ramp.elements[1].color = (0.263, 0.157, 0.079, 1)
bark.node_tree.links.new(texture.outputs["Fac"], ramp.inputs[0])


def frosting(mat, source):
    graph = mat.node_tree
    normal = graph.nodes.new("ShaderNodeNewGeometry")
    normal.location = -900, 580
    separate = graph.nodes.new("ShaderNodeSeparateXYZ")
    separate.location = -680, 580
    graph.links.new(normal.outputs["Normal"], separate.inputs[0])
    mask = graph.nodes.new("ShaderNodeMapRange")
    mask.location = -458, 580
    mask.inputs["From Min"].default_value = 0.21
    mask.inputs["From Max"].default_value = 0.68
    animate(mask.inputs["To Max"], [0, 0, 0, 1])
    graph.links.new(separate.outputs["Z"], mask.inputs["Value"])
    cover = graph.nodes.new("ShaderNodeMixRGB")
    cover.location = -160, 510
    cover.inputs[2].default_value = (0.884, 0.944, 1.0, 1)
    graph.links.new(mask.outputs[0], cover.inputs[0])
    if source:
        graph.links.new(source, cover.inputs[1])
    else:
        cover.inputs[1].default_value = mat.diffuse_color
    graph.links.new(cover.outputs[0], graph.nodes["Principled BSDF"].inputs["Base Color"])


frosting(bark, ramp.outputs[0])
frosting(rock.active_material, None)
grain(rock.active_material, 18, 0.81)

grain(fruit.active_material, 110, 0.13)
grain(leaf.active_material, 29, 0.21)


# Vary each leaf's pigment while keeping a single editable master.
def pigment(mat):
    graph = mat.node_tree
    bsdf = graph.nodes.get("Principled BSDF")
    variation = graph.nodes.new("ShaderNodeObjectInfo")
    variation.location = -860, 400
    shift = graph.nodes.new("ShaderNodeMapRange")
    shift.location = -610, 400
    shift.inputs["To Min"].default_value = 0.469
    shift.inputs["To Max"].default_value = 0.608
    tone = graph.nodes.new("ShaderNodeHueSaturation")
    tone.location = -320, 400
    colors = [(0.39, 0.63, 0.071, 1), (0.118, 0.318, 0.023, 1), (0.586, 0.261, 0.014, 1), (0.42, 0.129, 0.02, 1)]
    animate(tone.inputs["Color"], colors)
    graph.links.new(variation.outputs["Random"], shift.inputs[0])
    graph.links.new(shift.outputs[0], tone.inputs["Hue"])
    graph.links.new(tone.outputs[0], bsdf.inputs["Base Color"])


pigment(leaf.active_material)


# Grass-topped cross-section of the orchard, lit like a small botanical exhibit.
earth = material("Marl", (0.147, 0.083, 0.041))
turf = material("Field", (0.184, 0.253, 0.027))
palette(turf, [(0.38, 0.49, 0.069), (0.14, 0.31, 0.021), (0.467, 0.314, 0.055), (0.798, 0.87, 0.96)])
grain(earth, 21, 0.63)
grain(turf, 82, 0.38)
verts, faces = [], []
for k, (r, h) in enumerate([(2.49, -0.456), (2.73, -0.365), (2.79, -0.16), (2.73, -0.051), (2.48, 0.017)]):
    for j in range(100):
        a = j * tau / 100
        radius = r * (1 + 0.021 * sin(a * 4) + 0.023 * cos(a * 9) + 0.009 * sin(21 * a))
        verts.append((radius * cos(a), h + uniform(-0.026, 0.026), radius * sin(a)))
        if k:
            i = 100 * (k - 1) + j
            nxt = 100 * (k - 1) + (j + 1) % 100
            faces.append((i, i + 100, nxt + 100, nxt))
faces.append(tuple(reversed(range(400, 500))))
bed = make("Meadow | cutaway", verts, faces, earth, collection=ground)
bed.data.materials.append(turf)
for f in list(bed.data.polygons)[300:]:
    f.material_index = 1
verts, faces = [], []
for i in range(7200):
    a = uniform(0, tau)
    r = sqrt(uniform(0.41, 6.83))
    x, z = r * cos(a), r * sin(a)
    h = uniform(0.052, 0.186)
    for j in range(3):
        u = uniform(0, tau)
        dx, dz = 0.015 * cos(u), 0.015 * sin(u)
        k = len(verts)
        verts.extend(
            [(x - dx, -0.026, z - dz), (x + dx, -0.026, z + dz), (x + 0.79 * h * sin(u), h, z + 0.6 * h * cos(u))]
        )
        faces.append((k, k + 1, k + 2))
grass = make("Bentgrass", verts, faces, turf, collection=ground)
for f, s in zip(frames, [1, 1.1, 0.74, 0.21, 1]):
    grass.scale.z = s
    grass.keyframe_insert("scale", frame=f)

porcelain = material("Backdrop", (0.58, 0.548, 0.456))
palette(porcelain, [(0.552, 0.568, 0.48), (0.445, 0.517, 0.468), (0.587, 0.53, 0.433), (0.4, 0.507, 0.644)])
make(
    "Sweep",
    [(-90, -0.5, -90), (-90, -0.5, 90), (90, -0.5, 90), (90, -0.5, -90)],
    [(0, 1, 2, 3)],
    porcelain,
    collection=studio,
)
scene.world = bpy.data.worlds.new("Skylight")
scene.world.color = (0.424, 0.524, 0.655)
scene.render.engine = "CYCLES"
scene.cycles.samples = 16
scene.cycles.use_denoising = True
scene.render.resolution_x = 1400
scene.render.resolution_y = 1400
scene.render.resolution_percentage = 100
scene.render.filepath = "//orchard-"
focus = V((0, 0, 2.52))


def position(name, data, pos):
    obj = bpy.data.objects.new(name, data)
    studio.objects.link(obj)
    obj.location = pos
    obj.rotation_euler = (focus - V(pos)).to_track_quat("-Z", "Y").to_euler()
    obj.hide_set(True)
    return obj


for name, pos, power, size, color in [
    ("Softbox", (-5, -6, 10), 1200, 6, (1.0, 0.879, 0.647)),
    ("Rim", (4, 3, 8), 1650, 4, (1.0, 0.836, 0.487)),
    ("Sky", (5, -3, 4), 410, 5, (0.66, 0.81, 1.0)),
]:
    light = bpy.data.lights.new(name, "AREA")
    light.energy, light.size, light.color = power, size, color
    winter = (0.78, 0.86, 1.0)
    for f, c in zip(frames, [(1.0, 0.873, 0.806), (0.935, 0.988, 1.0), color, winter, (1.0, 0.873, 0.806)]):
        light.color = c
        light.keyframe_insert("color", frame=f)
    position(name, light, pos)
camera = bpy.data.cameras.new("Botanical portrait")
camera.type = "ORTHO"
camera.ortho_scale = 8.81
scene.camera = position("Camera", camera, (3.9, -15, 7.84))
bpy.ops.object.select_all(action="DESELECT")
scene.frame_set(121)
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        view = area.spaces.active
        view.overlay.show_overlays = False
        view.shading.color_type = "MATERIAL"
        view.shading.show_cavity = True
        view.shading.show_shadows = True
        view.region_3d.view_location = focus
        view.region_3d.view_distance = 11.8
        view.region_3d.view_perspective = "ORTHO"
        view.region_3d.view_rotation = scene.camera.rotation_euler.to_quaternion()
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(Path(args[1]).resolve()), compress=True)
