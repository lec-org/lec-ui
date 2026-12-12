// dom-snapshot — paints a DOM subtree into a Canvas2D context at its on-screen position.
//
// A WebGL lens cannot read the page's pixels, so glass that bends the page needs the
// page as a texture. This paints a good-enough picture of it: backgrounds (colours,
// gradients and images, with their size, position and repeat), rounded borders, text,
// inline SVG icons, canvases, images and video (with object-fit) and backdrop blur.
// Siblings are painted in CSS order: negative z-index, content, positioned, positive z-index.
// It is not a browser renderer: no shadows, conic gradients, masks, rotation or
// ::before/::after. An image from another origin is requested again with CORS; if its
// server does not allow that it is left out, because a canvas such an image has touched
// can never become a WebGL texture. Used by `material="clear"` glass, by GlassBadge and,
// through `drawAround`, for what every rim mirrors of the page around it.
//
// COPY THIS FILE VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

type Box = { x: number; y: number; w: number; h: number }
type Drawable = HTMLImageElement | HTMLCanvasElement | HTMLVideoElement

type Ellipsis = { left: number; right: number; bottom: number; clamp: boolean }
type Radius = number | { x: number; y: number }[]
const pinned = (position: string) => position === 'fixed' || position === 'sticky'
const sides = ['Top', 'Right', 'Bottom', 'Left'] as const

function boxPath(box: Box, radius: Radius) {
  const path = new Path2D()
  path.roundRect(box.x, box.y, box.w, box.h, radius)
  return path
}

function withClip(ctx: CanvasRenderingContext2D, path: Path2D | null, paint: () => void) {
  if (!path) return paint()
  ctx.save()
  try {
    ctx.clip(path)
    paint()
  } finally {
    ctx.restore()
  }
}

/** 常见的等圆角只读一个标量，椭圆和非对称圆角按 CSS 的整组比例约束归一化。 */
function radiusOf(style: CSSStyleDeclaration, box: Box): Radius {
  const uniform = style.borderRadius
  if (/^[\d.]+px$/.test(uniform)) return Math.min(parseFloat(uniform), box.w / 2, box.h / 2)
  const corners = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].map(value => {
    const [x, y = x] = value.split(' ')
    return { x: lengthOf(x, box.w), y: lengthOf(y, box.h) }
  })
  const [tl, tr, br, bl] = corners
  const scale = Math.min(1, box.w / Math.max(tl.x + tr.x, bl.x + br.x), box.h / Math.max(tl.y + bl.y, tr.y + br.y))
  return scale < 1 ? corners.map(({ x, y }) => ({ x: x * scale, y: y * scale })) : corners
}

/** 从外边框向内偏移；每个角的两个半轴分别扣除对应的边宽。 */
function insetPath(path: Path2D, box: Box, radius: Radius, widths: number[], fraction: number) {
  const [t, r, b, l] = widths.map(w => w * fraction)
  const w = box.w - l - r
  const h = box.h - t - b
  if (w <= 0 || h <= 0) return
  const inset = [l, r, r, l].map((dx, i) => {
    const corner = typeof radius === 'number' ? { x: radius, y: radius } : radius[i]
    return { x: Math.max(0, corner.x - dx), y: Math.max(0, corner.y - (i < 2 ? t : b)) }
  })
  path.roundRect(box.x + l, box.y + t, w, h, inset)
}

function paintBorders(ctx: CanvasRenderingContext2D, style: CSSStyleDeclaration, box: Box, getRadius: () => Radius) {
  const width = style.borderWidth
  if (width === '0px') return
  const widths = sides.map(side => parseFloat(style[`border${side}Width`]) || 0)
  if (!widths.some(Boolean)) return
  let center: Path2D | undefined
  const stroke = (w: number, color: string, dashed: boolean) => {
    if (!center) {
      center = new Path2D()
      insetPath(center, box, getRadius(), widths, 0.5)
    }
    ctx.strokeStyle = color
    ctx.lineWidth = w
    if (dashed) ctx.setLineDash([2 * w, w])
    ctx.stroke(center)
    if (dashed) ctx.setLineDash([])
  }
  const kind = style.borderStyle
  const color = style.borderColor
  if (style.border && (kind === 'solid' || kind === 'dashed')) {
    if (isVisibleColor(color)) stroke(widths[0], color, kind === 'dashed')
    return
  }
  // 内外圆角形成边框环，各边按相邻边宽比例斜接，延伸至圆角弧内。
  const radius = getRadius()
  const ring = boxPath(box, radius)
  insetPath(ring, box, radius, widths, 1)
  const [t, r, b, l] = widths
  const k = Math.min(box.w / (l + r), box.h / (t + b))
  const corner = (path: Path2D, i: number, inset: number) => {
    const right = i === 1 || i === 2
    const x = right ? box.w - r * inset : l * inset
    const y = i >= 2 ? box.h - b * inset : t * inset
    path.lineTo(box.x + x, box.y + y)
  }
  ctx.save()
  ctx.clip(ring, 'evenodd')
  sides.forEach((side, i) => {
    const line = style[`border${side}Style`]
    const color = style[`border${side}Color`]
    if (!widths[i] || line === 'none' || line === 'hidden' || !isVisibleColor(color)) return
    const j = (i + 1) % 4
    const wedge = new Path2D()
    corner(wedge, i, 0)
    corner(wedge, j, 0)
    corner(wedge, j, k)
    corner(wedge, i, k)
    if (line === 'dashed') {
      ctx.save()
      ctx.clip(wedge)
      stroke(widths[i], color, true)
      ctx.restore()
    } else {
      ctx.fillStyle = color
      ctx.fill(wedge)
    }
  })
  ctx.restore()
}

const isVisibleColor = (color: string) =>
  !!color && color !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(color) && !/\/\s*0\)$/.test(color)

/** Splits on a separator that is not inside parentheses: "a(1, 2), b" → ["a(1, 2)", "b"]. */
function splitTop(text: string, separator: string) {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === separator && depth === 0) {
      parts.push(text.slice(start, i))
      start = i + 1
    }
  }
  parts.push(text.slice(start))
  return parts.map((part) => part.trim()).filter(Boolean)
}

/** "40%" or "12px" of a span. */
const lengthOf = (token: string, span: number) => (token.endsWith('%') ? (span * parseFloat(token)) / 100 : parseFloat(token) || 0)

/** One axis of a CSS position ("25%", "12px", "right", "calc(100% - 8px)") inside `free` px of room. */
function along(token: string | undefined, free: number) {
  if (!token) return free / 2
  const calc = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(token)
  if (calc) return (free * Number(calc[1])) / 100 + (calc[2] === '-' ? -1 : 1) * Number(calc[3])
  if (/^-?[\d.]/.test(token)) return lengthOf(token, free)
  return token === 'left' || token === 'top' ? 0 : token === 'right' || token === 'bottom' ? free : free / 2
}

/** `background-position`, `object-position` and a gradient's `at …` as an offset into the free room. */
function placeOf(position: string, freeX: number, freeY: number): [number, number] {
  let [a, b, c, d] = splitTop(position, ' ')
  // "right 10px bottom 20px": offsets measured from the named edges.
  if (d) return [a === 'right' ? freeX - along(b, freeX) : along(b, freeX), c === 'bottom' ? freeY - along(d, freeY) : along(d, freeY)]
  if (a === 'top' || a === 'bottom' || b === 'left' || b === 'right') [a, b] = [b, a]
  return [along(a, freeX), along(b, freeY)]
}

// ── Sources: loading, and keeping the canvas readable ────────────────────────

const verdicts = new WeakMap<Drawable, { key: string; ok: boolean }>()

/**
 * Is this source safe to draw? One image without CORS (or an SVG, in some browsers)
 * taints the whole canvas and WebGL can then no longer read it, so each source is
 * tried once on a 1×1 canvas first. `key` is whatever makes it a different picture.
 */
function isClean(source: Drawable, key = '') {
  const known = verdicts.get(source)
  if (known && known.key === key) return known.ok
  let ok = false
  try {
    const probe = document.createElement('canvas')
    probe.width = probe.height = 1
    const ctx = probe.getContext('2d', { willReadFrequently: true })
    if (ctx) {
      ctx.drawImage(source, 0, 0, 1, 1)
      ctx.getImageData(0, 0, 1, 1)
      ok = true
    }
  } catch {
    // SecurityError: another origin without CORS. InvalidStateError: a broken image.
  }
  verdicts.set(source, { key, ok })
  return ok
}

const waiting = new WeakMap<HTMLImageElement, Set<() => void>>()

/** True once the image can be drawn. Until then `onStale` is called when it arrives. */
function isLoaded(image: HTMLImageElement, onStale?: () => void) {
  if (image.complete) return image.naturalWidth > 0
  if (!onStale) return false
  let callbacks = waiting.get(image)
  if (!callbacks) {
    const pending = (callbacks = new Set())
    waiting.set(image, pending)
    image.addEventListener(
      'load',
      () => {
        waiting.delete(image)
        pending.forEach((notify) => notify())
      },
      { once: true },
    )
  }
  callbacks.add(onStale)
  return false
}

const isSameOrigin = (src: string) => {
  try {
    const url = new URL(src, location.href)
    return url.protocol === 'data:' || url.protocol === 'blob:' || url.origin === location.origin
  } catch {
    return false
  }
}

const copies = new Map<string, HTMLImageElement>()

/** Our own copy of an image by URL: a CSS background, or an <img> the page loaded without CORS. */
function imageCopy(src: string) {
  let image = copies.get(src)
  if (!image) {
    if (copies.size > 200) copies.clear()
    image = new Image()
    if (!isSameOrigin(src)) image.crossOrigin = 'anonymous'
    image.decoding = 'async'
    image.src = src
    copies.set(src, image)
  }
  return image
}

/** Draws an image or a video frame into its box the way `object-fit` and `object-position` place it. */
function drawFitted(ctx: CanvasRenderingContext2D, source: Drawable, sw: number, sh: number, box: Box, radius: Radius, style: CSSStyleDeclaration) {
  const fit = style.objectFit
  let w = box.w
  let h = box.h
  if (fit !== 'fill') {
    const contain = Math.min(box.w / sw, box.h / sh)
    const k = fit === 'cover' ? Math.max(box.w / sw, box.h / sh) : fit === 'none' ? 1 : fit === 'scale-down' ? Math.min(1, contain) : contain
    w = sw * k
    h = sh * k
  }
  const [ox, oy] = placeOf(style.objectPosition, box.w - w, box.h - h)
  const clips = radius !== 0 || w > box.w + 0.5 || h > box.h + 0.5
  withClip(ctx, clips ? boxPath(box, radius) : null, () => ctx.drawImage(source, box.x + ox, box.y + oy, w, h))
}

const svgCache = new WeakMap<Element, { key: string; image: HTMLImageElement }>()
/** Set when this browser treats an SVG image as unreadable: icons are then left out. */
let svgTaints = false

/**
 * Draws an inline SVG as an image. Colours that come from classes are inlined first.
 * Built once per element and rebuilt when the colour, the cache key or the size
 * changes, so an animated SVG keeps its first frame instead of rebuilding every call.
 */
function drawSvg(ctx: CanvasRenderingContext2D, svg: SVGSVGElement, color: string, box: Box, onStale: (() => void) | undefined, cacheKey: string) {
  if (svgTaints) return
  const key = `${color}|${cacheKey}|${Math.round(box.w)}x${Math.round(box.h)}`
  let entry = svgCache.get(svg)
  if (!entry || entry.key !== key) {
    const clone = svg.cloneNode(true) as SVGSVGElement
    const originals = [svg, ...svg.querySelectorAll('*')]
    const clones = [clone, ...clone.querySelectorAll('*')]
    originals.forEach((original, i) => {
      const style = getComputedStyle(original)
      const target = clones[i] as SVGElement
      target.removeAttribute('class')
      target.style.fill = style.fill
      target.style.stroke = style.stroke
      target.style.animation = 'none'
    })
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    clone.setAttribute('width', String(box.w))
    clone.setAttribute('height', String(box.h))
    clone.style.color = color
    const image = new Image()
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`
    entry = { key, image }
    svgCache.set(svg, entry)
  }
  if (!isLoaded(entry.image, onStale)) return
  if (isClean(entry.image)) ctx.drawImage(entry.image, box.x, box.y, box.w, box.h)
  else svgTaints = true
}

// ── Backgrounds: gradients and images ────────────────────────────────────────

type Stop = { color: string; at: number | null; px: boolean }
type Gradient =
  | { kind: 'linear'; repeating: boolean; stops: Stop[]; angle: number; corner: string }
  | { kind: 'radial'; repeating: boolean; stops: Stop[]; circle: boolean; extent: string; size: string[]; at: string }
type BackgroundImage = { kind: 'url'; src: string } | Gradient

function parseStops(args: string[], currentColor: string): Stop[] | null {
  const stops: Stop[] = []
  for (const arg of args) {
    const tokens = splitTop(arg, ' ')
    const positions: string[] = []
    while (tokens.length && /^-?[\d.]+(%|px)$/.test(tokens[tokens.length - 1])) positions.unshift(tokens.pop() as string)
    if (!tokens.length) continue // a colour hint (a position alone) is skipped
    const color = tokens.join(' ').replace(/currentcolor/gi, currentColor)
    if (!positions.length) stops.push({ color, at: null, px: false })
    for (const position of positions) stops.push({ color, at: parseFloat(position), px: position.endsWith('px') })
  }
  return stops.length > 1 ? stops : null
}

/** One layer of a computed `background-image`; null for what is not supported (conic gradients, image-set…). */
function parseImage(text: string, currentColor: string): BackgroundImage | null {
  const url = /^url\((['"]?)(.*)\1\)$/.exec(text)
  if (url) return { kind: 'url', src: url[2] }
  const gradient = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(text)
  if (!gradient) return null
  const repeating = !!gradient[1]
  const args = splitTop(gradient[3], ',')
  // The first argument is the direction or the shape, unless it is already a colour.
  // "in oklab" (the interpolation space) is dropped: canvas always blends in sRGB.
  const first = args[0] ?? ''
  const head = first.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, '').trim()
  const spaceOnly = head === '' && first !== ''
  if (gradient[2] === 'linear') {
    let angle = Math.PI
    let corner = ''
    let isDirection = spaceOnly
    if (/^to\s/.test(head)) {
      const v = /top/.test(head) ? 't' : /bottom/.test(head) ? 'b' : ''
      const hz = /left/.test(head) ? 'l' : /right/.test(head) ? 'r' : ''
      if (v && hz) corner = v + hz
      else angle = ({ t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 } as Record<string, number>)[v || hz] ?? Math.PI
      isDirection = true
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(head)) {
      const n = parseFloat(head)
      angle = head.endsWith('turn') ? n * Math.PI * 2 : head.endsWith('grad') ? (n * Math.PI) / 200 : head.endsWith('rad') ? n : (n * Math.PI) / 180
      isDirection = true
    }
    const stops = parseStops(isDirection ? args.slice(1) : args, currentColor)
    return stops && { kind: 'linear', repeating, stops, angle, corner }
  }
  const isShape = spaceOnly || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(head)
  const [shape = '', at = 'center'] = isShape ? head.split(/\s*\bat\s+/) : []
  const size = shape.match(/-?[\d.]+(px|%)/g) ?? []
  const stops = parseStops(isShape ? args.slice(1) : args, currentColor)
  return (
    stops && {
      kind: 'radial',
      repeating,
      stops,
      circle: /circle/.test(shape) || size.length === 1,
      extent: /(closest|farthest)-(side|corner)/.exec(shape)?.[0] ?? 'farthest-corner',
      size,
      at,
    }
  )
}

const parsed = new Map<string, (BackgroundImage | null)[]>()

function imagesOf(style: CSSStyleDeclaration) {
  const value = style.backgroundImage
  const key = /currentcolor/i.test(value) ? `${value}|${style.color}` : value
  let images = parsed.get(key)
  if (!images) {
    if (parsed.size > 300) parsed.clear()
    images = splitTop(value, ',').map((image) => parseImage(image, style.color))
    parsed.set(key, images)
  }
  return images
}

/** A stop's colour at zero alpha. CSS fades in premultiplied colour, canvas does not, so "transparent" has to keep the hue next to it. */
function clearOf(color: string) {
  const legacy = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(color)
  if (legacy) return `rgba(${legacy[1]}, ${legacy[2]}, ${legacy[3]}, 0)`
  const modern = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(color)
  return modern ? `${modern[1]} / 0)` : color
}

/**
 * Resolves stop positions along a gradient line `length` px long. Returns the part of
 * the line the stops span (`from`..`to`, as fractions of it) and each stop inside that
 * part (0..1). `reach`: how far along the line the box extends (repeats cover it).
 */
function rampOf(stops: Stop[], length: number, repeating: boolean, reach = 1) {
  const at = stops.map((stop) => (stop.at === null ? null : stop.px ? stop.at / Math.max(length, 1e-6) : stop.at / 100))
  if (at[0] === null) at[0] = 0
  if (at[at.length - 1] === null) at[at.length - 1] = 1
  for (let i = 1; i < at.length; i++) {
    if (at[i] === null) {
      // Stops without a position are spread evenly between their neighbours.
      let j = i
      while (at[j] === null) j++
      const a = at[i - 1] as number
      const b = Math.max(at[j] as number, a)
      for (let k = i; k < j; k++) at[k] = a + ((b - a) * (k - i + 1)) / (j - i + 1)
    }
    at[i] = Math.max(at[i] as number, at[i - 1] as number)
  }
  let list: [number, string][] = []
  stops.forEach((stop, i) => {
    const p = at[i] as number
    const before = stops[i - 1]
    const after = stops[i + 1]
    // A transparent stop becomes its neighbours' colours at zero alpha (see clearOf).
    const fades = !isVisibleColor(stop.color)
    const fromBefore = fades && !!before && isVisibleColor(before.color)
    const toAfter = fades && !!after && isVisibleColor(after.color)
    if (fromBefore) list.push([p, clearOf(before.color)])
    if (toAfter) list.push([p, clearOf(after.color)])
    if (!fromBefore && !toAfter) list.push([p, stop.color])
  })
  let from = list[0][0]
  let to = list[list.length - 1][0]
  const period = to - from
  if (repeating && period > 1e-4) {
    const first = Math.floor(-from / period)
    const count = Math.ceil((reach - from) / period) - first
    if (count > 200) return null
    const one = list
    list = []
    for (let k = first; k < first + count; k++) for (const [p, color] of one) list.push([p + k * period, color])
    from += first * period
    to = from + count * period
  }
  // Stops that all share one position are a hard edge: keep the line a hair long, or canvas paints nothing.
  const span = Math.max(to - from, 0.02 / Math.max(length, 1e-6))
  return { from, to: from + span, stops: list.map(([p, color]): [number, string] => [Math.min(1, Math.max(0, (p - from) / span)), color]) }
}

/** Fills (0, 0, w, h) with a CSS gradient. */
function fillGradient(ctx: CanvasRenderingContext2D, gradient: Gradient, w: number, h: number) {
  if (gradient.kind === 'linear') {
    let angle = gradient.angle
    if (gradient.corner) {
      // "to top right": the line that puts the two neighbouring corners on the 50 % mark.
      const base = Math.atan2(h, w)
      angle = ({ tr: base, br: Math.PI - base, bl: Math.PI + base, tl: -base } as Record<string, number>)[gradient.corner] ?? base
    }
    const sin = Math.sin(angle)
    const cos = Math.cos(angle)
    const length = Math.abs(w * sin) + Math.abs(h * cos)
    const ramp = rampOf(gradient.stops, length, gradient.repeating)
    if (!ramp) return
    // The gradient line runs through the centre of the box.
    const x = (t: number) => w / 2 + sin * length * (t - 0.5)
    const y = (t: number) => h / 2 - cos * length * (t - 0.5)
    const fill = ctx.createLinearGradient(x(ramp.from), y(ramp.from), x(ramp.to), y(ramp.to))
    for (const [p, color] of ramp.stops) fill.addColorStop(p, color)
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, w, h)
    return
  }
  const [cx, cy] = placeOf(gradient.at, w, h)
  const dx = [Math.abs(cx), Math.abs(w - cx)]
  const dy = [Math.abs(cy), Math.abs(h - cy)]
  const pick = gradient.extent.startsWith('closest') ? Math.min : Math.max
  let rx = pick(...dx)
  let ry = pick(...dy)
  if (gradient.size.length) {
    rx = lengthOf(gradient.size[0], w)
    ry = gradient.size[1] ? lengthOf(gradient.size[1], h) : rx
  } else if (gradient.circle) rx = ry = gradient.extent.endsWith('corner') ? Math.hypot(rx, ry) : pick(rx, ry)
  else if (gradient.extent.endsWith('corner')) {
    rx *= Math.SQRT2
    ry *= Math.SQRT2
  }
  if (rx < 0.01 || ry < 0.01) return
  const ramp = rampOf(gradient.stops, rx, gradient.repeating, Math.hypot(Math.max(...dx) / rx, Math.max(...dy) / ry))
  if (!ramp) return
  const inner = Math.max(0, rx * ramp.from)
  const fill = ctx.createRadialGradient(0, 0, inner, 0, 0, Math.max(rx * ramp.to, inner + 1e-3))
  for (const [p, color] of ramp.stops) fill.addColorStop(p, color)
  // An ellipse is a circle squeezed along y.
  ctx.save()
  ctx.translate(cx, cy)
  ctx.scale(1, ry / rx)
  ctx.fillStyle = fill
  ctx.fillRect(-cx, (-cy * rx) / ry, w, (h * rx) / ry)
  ctx.restore()
}

/**
 * Paints an element's `background-image` layers. `area` is the box they are sized and
 * positioned in, `bounds` the part of it worth painting. The caller has clipped to the box.
 */
function paintBackgrounds(ctx: CanvasRenderingContext2D, style: CSSStyleDeclaration, area: Box, bounds: Box, onStale?: () => void) {
  const images = imagesOf(style)
  const sizes = splitTop(style.backgroundSize, ',')
  const positions = splitTop(style.backgroundPosition, ',')
  const repeats = splitTop(style.backgroundRepeat, ',')
  // The first layer is the top one: paint from the last.
  for (let n = images.length - 1; n >= 0; n--) {
    const image = images[n]
    if (!image) continue
    let source: HTMLImageElement | null = null
    let tw = area.w
    let th = area.h
    if (image.kind === 'url') {
      source = imageCopy(image.src)
      if (!isLoaded(source, onStale) || !isClean(source)) continue
      tw = source.naturalWidth
      th = source.naturalHeight
    }
    // Tile size: gradients have no size of their own and fill the area.
    const size = sizes[n % sizes.length] ?? 'auto'
    if (size === 'cover' || size === 'contain') {
      const k = (size === 'cover' ? Math.max : Math.min)(area.w / tw, area.h / th)
      tw *= k
      th *= k
    } else {
      const [sw = 'auto', sh = 'auto'] = splitTop(size, ' ')
      const ratio = tw / th
      if (sw !== 'auto') tw = lengthOf(sw, area.w)
      if (sh !== 'auto') th = lengthOf(sh, area.h)
      if (source && sw !== 'auto' && sh === 'auto') th = tw / ratio
      if (source && sw === 'auto' && sh !== 'auto') tw = th * ratio
    }
    if (!(tw >= 0.5 && th >= 0.5)) continue
    const [ox, oy] = placeOf(positions[n % positions.length] ?? '0% 0%', area.w - tw, area.h - th)
    const repeat = repeats[n % repeats.length] ?? 'repeat'
    const [repeatX, repeatY = repeatX] = repeat.split(' ')
    const tilesX = repeat !== 'repeat-y' && repeatX !== 'no-repeat'
    const tilesY = repeat !== 'repeat-x' && repeatY !== 'no-repeat'
    // Only the tiles that reach the visible part.
    const x0 = area.x + ox
    const y0 = area.y + oy
    const i0 = tilesX ? Math.floor((bounds.x - x0) / tw) : 0
    const i1 = tilesX ? Math.floor((bounds.x + bounds.w - x0 - 0.01) / tw) : 0
    const j0 = tilesY ? Math.floor((bounds.y - y0) / th) : 0
    const j1 = tilesY ? Math.floor((bounds.y + bounds.h - y0 - 0.01) / th) : 0
    // A very fine pattern blurs to nothing under glass: not worth hundreds of tiles.
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue
    try {
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          ctx.save()
          ctx.translate(x0 + i * tw, y0 + j * th)
          if (source) ctx.drawImage(source, 0, 0, tw, th)
          else fillGradient(ctx, image as Gradient, tw, th)
          ctx.restore()
        }
      }
    } catch {
      // A colour this browser's canvas cannot parse: the layer is left out
      // (the gradient is built before anything else is saved, so one restore is owed).
      ctx.restore()
    }
  }
}

// ── Text and backdrop blur ───────────────────────────────────────────────────

/** Draws one text node line by line, where the page laid it out and in its own font. */
function drawText(
  ctx: CanvasRenderingContext2D,
  node: Text,
  style: CSSStyleDeclaration,
  originX: number,
  originY: number,
  isVisible: (rect: DOMRect) => boolean,
  range: Range,
  ellipsis?: Ellipsis,
) {
  const raw = node.data
  if (!raw.trim()) return
  range.selectNode(node)
  // 双向文字在同一行可能有多个矩形，省略号也可能产生重叠片段。
  const lines: DOMRect[] = []
  for (const rect of range.getClientRects()) {
    if (!rect.width) continue
    const prev = lines[lines.length - 1]
    if (prev && Math.abs(prev.top - rect.top) < 0.5) {
      const left = Math.min(prev.left, rect.left)
      prev.width = Math.max(prev.right, rect.right) - left
      prev.x = left
    } else lines.push(rect)
  }
  if (!lines.some(isVisible)) return
  const transform = style.textTransform
  const lang = transform === 'none' ? undefined : localeOf(node.parentElement?.closest('[lang]')?.getAttribute('lang') ?? '')
  const preserveSpaces = /^(pre|pre-wrap|break-spaces)$/.test(style.whiteSpace)
  let transformed = raw
  if (transform === 'uppercase') transformed = raw.toLocaleUpperCase(lang)
  if (transform === 'lowercase') transformed = raw.toLocaleLowerCase(lang)
  // WebKit 的字符 Range 在 ß → SS 等扩展后使用显示偏移。此时按完整行盒的实测宽度切显示文本。
  const expanded = transformed.length !== raw.length
  const source = expanded && !preserveSpaces ? transformed.replace(/[\t\n\f\r ]+/g, ' ') : transformed
  const rtl = style.direction === 'rtl'
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  if ('letterSpacing' in ctx) ctx.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
  ctx.direction = rtl ? 'rtl' : 'ltr'
  ctx.textAlign = rtl ? 'right' : 'left'
  ctx.fillStyle = style.color
  ctx.textBaseline = 'alphabetic'
  const metrics = ctx.measureText('Hgİş')
  const ascent = metrics.fontBoundingBoxAscent
  const descent = metrics.fontBoundingBoxDescent
  // 只查询可见行的 UTF-16 起点。探测单字符 Range，避免反复测量增长的整段前缀。
  const startOfLine = (top: number, low: number) => {
    let high = raw.length
    while (low < high) {
      let mid = Math.floor((low + high) / 2)
      if (mid > low && /[\uDC00-\uDFFF]/.test(raw[mid])) mid--
      const end = mid + (raw.codePointAt(mid)! > 0xffff ? 2 : 1)
      range.setStart(node, mid)
      range.setEnd(node, end)
      let rect = range.getClientRects()[0]
      if (!rect) {
        // 折叠空白没有自己的行盒，沿当前二分区间回看最后一个可见片段。
        range.setStart(node, low)
        const rects = range.getClientRects()
        rect = rects[rects.length - 1]
      }
      if (!rect || rect.top < top - 0.5) low = end
      else high = mid
    }
    return low
  }
  const fittingEnd = (text: string, start: number, width: number) => {
    let low = start
    let high = Math.min(text.length, start + 1)
    const fits = (end: number) => ctx.measureText(text.slice(start, end)).width <= width
    while (high < text.length && fits(high)) {
      low = high
      high = Math.min(text.length, start + 2 * (high - start))
    }
    while (low < high) {
      const mid = Math.ceil((low + high) / 2)
      if (fits(mid)) low = mid
      else high = mid - 1
    }
    return low
  }
  let previousEnd = 0
  let previousLine = -1
  for (const [i, rect] of lines.entries()) {
    if (ellipsis && rect.top >= ellipsis.bottom) break
    const visible = isVisible(rect)
    if (!visible && !expanded) continue
    const start = expanded || i === previousLine + 1 ? previousEnd : startOfLine(rect.top, previousEnd)
    const next = lines[i + 1]
    let end = source.length
    if (next) end = expanded ? fittingEnd(source, start, rect.width + 0.5) : startOfLine(next.top, start)
    previousLine = i
    previousEnd = end
    if (expanded && !preserveSpaces && source[end] === ' ') previousEnd++
    if (!visible) continue
    let line = source.slice(start, end)
    if (!preserveSpaces) line = line.replace(/[\t\n\f\r ]+/g, ' ').trim()
    if (!line) continue
    if (transform === 'capitalize') {
      line = line.replace(/(^|\s)(\S)/gu, (match, gap: string, letter: string, index: number) =>
        index === 0 && start && !/\s/.test(raw[start - 1]) ? match : gap + letter.toLocaleUpperCase(lang))
    }
    let x = rtl ? rect.right : rect.left
    // 行首空白在相邻内联节点后可能占位，块首和软换行处则会被折叠。
    if (!preserveSpaces && /^[ \t\n\r]/.test(source[start])) {
      const space = ctx.measureText(' ').width
      if (rect.width - ctx.measureText(line).width > space / 2) x += rtl ? -space : space
    }
    const baseline = rect.top - originY + (rect.height - (ascent + descent)) / 2 + ascent
    if (ellipsis && ((ellipsis.clamp && next && next.top >= ellipsis.bottom) || rect.right > ellipsis.right + 0.5 || rect.left < ellipsis.left - 0.5)) {
      const room = rtl ? x - ellipsis.left : ellipsis.right - x
      // 省略时按字素截断，保留 emoji 组合、代理对和大小写扩展。
      const available = room - ctx.measureText('…').width
      let low = fittingEnd(line, 0, available)
      if (low < line.length) {
        if (typeof Intl.Segmenter === 'function') low = new Intl.Segmenter(lang).segment(line).containing(low)?.index ?? low
        else if (/[\uDC00-\uDFFF]/.test(line[low])) low--
      }
      line = line.slice(0, low).trimEnd() + '…'
    }
    ctx.fillText(line, x - originX, baseline)
  }
}

let scratch: HTMLCanvasElement | undefined

/**
 * Blurs a box of the canvas in place (the counterpart of `backdrop-filter: blur()`).
 * Like CSS, only what is inside the box is blurred and its edge pixels repeat outwards,
 * so content next to a frosted bar does not bleed into it.
 */
function blurBackdrop(ctx: CanvasRenderingContext2D, box: Box, radius: Radius, blurPx: number) {
  const matrix = ctx.getTransform()
  const scale = matrix.a
  // (A context may be scaled a hair differently each way: the engine fits a small picture to its canvas.)
  const scaleY = matrix.d
  const left = Math.max(0, Math.floor(box.x * scale + matrix.e))
  const top = Math.max(0, Math.floor(box.y * scaleY + matrix.f))
  const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * scale + matrix.e)) - left
  const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * scaleY + matrix.f)) - top
  if (w < 1 || h < 1) return
  const pad = Math.ceil(blurPx * scale * 3)
  scratch ??= document.createElement('canvas')
  scratch.width = w + 2 * pad
  scratch.height = h + 2 * pad
  const copy = scratch.getContext('2d')
  if (!copy) return
  copy.imageSmoothingEnabled = false
  copy.drawImage(ctx.canvas, left, top, w, h, pad, pad, w, h)
  copy.drawImage(scratch, pad, pad, 1, h, 0, pad, pad, h)
  copy.drawImage(scratch, pad + w - 1, pad, 1, h, pad + w, pad, pad, h)
  copy.drawImage(scratch, 0, pad, w + 2 * pad, 1, 0, 0, w + 2 * pad, pad)
  copy.drawImage(scratch, 0, pad + h - 1, w + 2 * pad, 1, 0, pad + h, w + 2 * pad, pad)
  ctx.save()
  ctx.clip(boxPath(box, radius))
  ctx.resetTransform()
  ctx.globalAlpha = 1
  ctx.clearRect(left, top, w, h)
  ctx.filter = `blur(${blurPx * scale}px)`
  ctx.drawImage(scratch, left - pad, top - pad)
  ctx.restore()
}

// ── The walk ─────────────────────────────────────────────────────────────────

/**
 * Where a child paints among its siblings (CSS 2.1 appendix E, per parent):
 * 0 negative z-index, 1 content in the flow, 2 positioned and stacking boxes, 3 positive z-index.
 */
function layerOf(style: CSSStyleDeclaration, position: string, inFlexOrGrid: boolean): [layer: number, z: number] {
  const positioned = position !== 'static'
  const z = (positioned || inFlexOrGrid) && style.zIndex !== 'auto' ? parseInt(style.zIndex, 10) || 0 : 0
  if (z) return [z < 0 ? 0 : 3, z]
  const stacks =
    positioned ||
    style.opacity !== '1' ||
    style.transform !== 'none' ||
    style.filter !== 'none' ||
    style.isolation === 'isolate' ||
    (style.backdropFilter || 'none') !== 'none'
  return [stacks ? 2 : 1, 0]
}

export type DomSnapshotOptions = {
  /**
   * The viewport point that lands on the context's origin, in CSS px.
   * Pass a `getBoundingClientRect()` result; only `left` and `top` are read.
   */
  origin: { left: number; top: number }
  /** Visit only elements whose box intersects this viewport rectangle. */
  region?: { left: number; top: number; right: number; bottom: number }
  /** Return true to leave an element and everything inside it out. */
  skip?: (element: Element) => boolean
  /** Called when an image or an SVG that was not ready has loaded: draw again. */
  onStale?: () => void
  /** Any string that changes when icon colours may have changed, such as the theme name. */
  cacheKey?: string
  /**
   * Filled in by the walk, for a caller that wants to know whether its picture survives a scroll:
   * `pinned` gets every fixed or sticky element met, `touched` says one of them reaches the region,
   * and `loose` that something painted may move by itself (an animation, an inline transform, a fixed background).
   */
  found?: { pinned: Element[]; touched: boolean; loose: boolean }
}

/**
 * Paints `root` and everything inside it into `ctx`. The context must already be
 * scaled so that one unit is one CSS px. Boxes that clip their overflow clip their
 * children; fixed and sticky elements are painted last, on top.
 */
/** A computed `clip-path` of the `inset()` or `path()` kind as a canvas path; anything else is not clipped. */
function clipShape(value: string, box: Box): Path2D | null {
  if (!value || value === 'none') return null
  const path = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(value)
  if (path) {
    const shape = new Path2D()
    shape.addPath(new Path2D(path[1]), new DOMMatrix().translate(box.x, box.y))
    return shape
  }
  const inset = /^inset\((.*)\)$/s.exec(value)
  if (!inset) return null
  const [sides, round = ''] = inset[1].split(/\s+round\s+/)
  const [t, r = t, b = t, l = r] = sides.trim().split(/\s+/)
  const top = lengthOf(t, box.h)
  const right = lengthOf(r, box.w)
  const bottom = lengthOf(b, box.h)
  const left = lengthOf(l, box.w)
  const w = Math.max(0, box.w - left - right)
  const h = Math.max(0, box.h - top - bottom)
  const shape = new Path2D()
  shape.roundRect(box.x + left, box.y + top, w, h, Math.min(round ? lengthOf(round.trim().split(/\s+/)[0], Math.min(w, h)) : 0, w / 2, h / 2))
  return shape
}

/** Screen-reader-only text (a 1 px square) and empty boxes: never painted. */
const isEmpty = (rect: DOMRect) => rect.width <= 0 || rect.height <= 0 || (rect.width <= 1 && rect.height <= 1)

let locale: { of: string; is: string | undefined } | undefined
/** The page's language as a locale, worked out once for each value of `lang`. */
function localeOf(lang: string) {
  if (locale?.of === lang) return locale.is
  let is: string | undefined
  try {
    is = Intl.getCanonicalLocales(lang)[0]
  } catch {
    // Not a language tag: the default locale's rules apply.
  }
  locale = { of: lang, is }
  return is
}

export function drawDom(ctx: CanvasRenderingContext2D, root: Element, options: DomSnapshotOptions) {
  const { origin, region, skip, onStale, cacheKey = document.documentElement.className, found } = options
  const originX = origin.left
  const originY = origin.top
  // 样式值只在此次遍历使用，延后绘制的定位元素也沿用本次读取。
  const readStyle = (element: Element) => {
    const style = getComputedStyle(element)
    return { style, display: style.display, position: style.position }
  }
  type Style = ReturnType<typeof readStyle>
  const deferred: { element: Element; opacity: number; values: Style }[] = []
  const intersects = (rect: DOMRect) =>
    !region || (rect.right > region.left && rect.left < region.right && rect.bottom > region.top && rect.top < region.bottom)
  const range = document.createRange()

  const walk = (element: Element, parentOpacity: number, isDeferred = false, values = readStyle(element), measured?: DOMRect, ellipsis?: Ellipsis) => {
    const { style, display, position } = values
    // 模态表面及显式排除的前景不参与底层玻璃的背景取样。
    if (element.matches('[data-glass-skip], [aria-modal="true"], dialog:modal') || skip?.(element)) return
    if (display === 'none' || style.visibility === 'hidden') return
    const opacity = parentOpacity * Number(style.opacity)
    if (opacity < 0.01) return
    // 显式标注的底板按 DOM 顺序绘制，保留其上方内容供玻璃折射采样。
    if (!isDeferred && element !== root && !element.hasAttribute('data-glass-backdrop') && pinned(position)) {
      deferred.push({ element, opacity: parentOpacity, values })
      found?.pinned.push(element)
      return
    }
    const drawChildren = () => {
      const inFlexOrGrid = /flex|grid/.test(display)
      let nodes: Iterable<ChildNode> = element.childNodes
      if (element instanceof HTMLDetailsElement && !element.open) {
        nodes = element.querySelectorAll(':scope > summary:first-of-type')
      }
      const children: { node: ChildNode; childStyle: Style | null; layer: number; z: number; rect?: DOMRect }[] = []
      for (const node of nodes) {
        let childStyle: Style | null = null
        let rect: DOMRect | undefined
        if (node instanceof Element) {
          childStyle = readStyle(node)
          if (!pinned(childStyle.position) && childStyle.display !== 'contents') {
            rect = node.getBoundingClientRect()
            if (isEmpty(rect) || !intersects(rect)) continue
          }
        }
        const [layer, z] = childStyle ? layerOf(childStyle.style, childStyle.position, inFlexOrGrid) : [1, 0]
        children.push({ node, childStyle, layer, z, rect })
      }
      // The sort is stable: within a layer, document order.
      children.sort((a, b) => a.layer - b.layer || a.z - b.z)
      for (const { node, childStyle, rect } of children) {
        if (childStyle) walk(node as Element, opacity, false, childStyle, rect, ellipsis)
        else if (node.nodeType === Node.TEXT_NODE) {
          ctx.globalAlpha = opacity
          drawText(ctx, node as Text, style, originX, originY, intersects, range, ellipsis)
        }
      }
    }
    if (display === 'contents') {
      if (style.contentVisibility !== 'hidden') drawChildren()
      return
    }
    // (Nothing on the page moves during a walk: a box measured among its siblings is still right.)
    const rect = measured ?? element.getBoundingClientRect()
    // Screen-reader-only text (a 1 px square) and empty boxes are not painted, a hairline is;
    // nothing outside the region is visited.
    if (isEmpty(rect) || !intersects(rect)) return
    if (found) {
      if (isDeferred) found.touched = true
      else if (!found.loose) {
        // A transform from a stylesheet stays put (a centred box); one written inline is a script's, and may follow the scroll.
        const inline = (element as HTMLElement).style as CSSStyleDeclaration | undefined
        found.loose =
          style.animationName !== 'none' ||
          (style.backgroundImage !== 'none' && style.backgroundAttachment.includes('fixed')) ||
          (!!inline && !!(inline.transform || inline.translate || inline.rotate || inline.scale))
      }
    }
    const box: Box = { x: rect.left - originX, y: rect.top - originY, w: rect.width, h: rect.height }
    // A `clip-path` (inset or path) cuts the box and everything inside it, as on screen.
    const shape = clipShape(style.clipPath, box)
    withClip(ctx, shape, () => {
      const clamp = parseInt(style.webkitLineClamp, 10) > 0
      if (clamp || (style.textOverflow === 'ellipsis' && style.overflowX !== 'visible')) {
        const inset = (side: 'Left' | 'Right' | 'Bottom') => parseFloat(style[`border${side}Width`]) + parseFloat(style[`padding${side}`])
        const left = rect.left + inset('Left')
        ellipsis = { left, right: Math.max(left, rect.right - inset('Right')), bottom: Math.max(rect.top, rect.bottom - inset('Bottom')), clamp }
      }
      paintBox(element, style, box, opacity, drawChildren)
    })
  }
  const paintBox = (element: Element, style: CSSStyleDeclaration, box: Box, opacity: number, drawChildren: () => void) => {
    let radius: Radius | undefined
    const getRadius = () => radius ??= radiusOf(style, box)
    // Frosted veil (backdrop-filter: blur): blur what is already painted beneath it first,
    // otherwise text behind a translucent veil shows up sharp in the glass.
    const backdropBlur = /blur\(([\d.]+)px\)/.exec(style.backdropFilter)
    if (backdropBlur) blurBackdrop(ctx, box, getRadius(), Number(backdropBlur[1]))
    ctx.globalAlpha = opacity
    // `background-clip: text` paints the background inside the letters only: no box.
    const hasBox = style.backgroundClip !== 'text'
    const background = style.backgroundColor
    if (hasBox && isVisibleColor(background)) {
      ctx.fillStyle = background
      ctx.fill(boxPath(box, getRadius()))
    }
    if (hasBox && style.backgroundImage !== 'none') {
      // The part of the box inside the region: only the tiles that reach it are painted.
      const bounds = { ...box }
      if (region) {
        bounds.x = Math.max(box.x, region.left - originX)
        bounds.y = Math.max(box.y, region.top - originY)
        bounds.w = Math.min(box.x + box.w, region.right - originX) - bounds.x
        bounds.h = Math.min(box.y + box.h, region.bottom - originY) - bounds.y
      }
      // A fixed background is laid out in the viewport, whatever the element's box.
      const area: Box = style.backgroundAttachment.includes('fixed') ? { x: -originX, y: -originY, w: innerWidth, h: innerHeight } : box
      withClip(ctx, boxPath(box, getRadius()), () => paintBackgrounds(ctx, style, area, bounds, onStale))
    }
    if (style.contentVisibility === 'hidden') {
      paintBorders(ctx, style, box, getRadius)
      return
    }
    if (element instanceof HTMLCanvasElement || element instanceof SVGSVGElement) {
      const radius = getRadius()
      withClip(ctx, radius ? boxPath(box, radius) : null, () => {
        if (element instanceof SVGSVGElement) drawSvg(ctx, element, style.color, box, onStale, cacheKey)
        else if (element.width && element.height && isClean(element)) ctx.drawImage(element, box.x, box.y, box.w, box.h)
      })
    } else if (element instanceof HTMLImageElement) {
      const src = element.currentSrc || element.src
      if (src) {
        const image = element.complete && element.naturalWidth && isClean(element, src) ? element : imageCopy(src)
        if (isLoaded(image, onStale) && isClean(image, src)) drawFitted(ctx, image, image.naturalWidth, image.naturalHeight, box, getRadius(), style)
      }
    } else if (element instanceof HTMLVideoElement) {
      if (element.readyState >= 2 && element.videoWidth && isClean(element, element.currentSrc)) drawFitted(ctx, element, element.videoWidth, element.videoHeight, box, getRadius(), style)
    } else {
      paintBorders(ctx, style, box, getRadius)
      const clips = style.overflow !== 'visible' && element !== document.body && element !== document.documentElement
      withClip(ctx, clips ? boxPath(box, getRadius()) : null, drawChildren)
      return
    }
    paintBorders(ctx, style, box, getRadius)
  }
  walk(root, 1)
  for (const { element, opacity, values } of deferred) walk(element, opacity, true, values)
  ctx.globalAlpha = 1
}

/**
 * Paints what surrounds a box of the viewport, `reach` px past it on every side, with the box's
 * top-left on the context's origin: what a glass rim mirrors (`GlassLens.reflection`).
 */
export function drawAround(
  ctx: CanvasRenderingContext2D,
  root: Element,
  box: { left: number; top: number; width: number; height: number },
  reach: number,
  options: Pick<DomSnapshotOptions, 'skip' | 'onStale'>,
) {
  drawDom(ctx, root, {
    ...options,
    origin: box,
    region: { left: box.left - reach, top: box.top - reach, right: box.left + box.width + reach, bottom: box.top + box.height + reach },
  })
}
