import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent
} from 'react';
import Matter from 'matter-js';
import './FolderFloat.css';

const { Bodies, Body, Composite, Engine } = Matter;

export type FolderFloatItem = string | { label: string; value: string };
export type FolderFloatTrigger = 'hover' | 'click';

export interface FolderFloatProps {
  items?: FolderFloatItem[];
  label?: string;
  sublabel?: string;
  trigger?: FolderFloatTrigger;
  defaultOpen?: boolean;
  closeOnSelect?: boolean;
  physics?: boolean;
  drift?: number;
  onSelect?: (value: string, index: number) => void;
  onOpenChange?: (open: boolean) => void;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  spread?: number;
  lift?: number;
  tilt?: number;
  flapAngle?: number;
  restAngle?: number;
  openDuration?: number;
  stagger?: number;
  bounce?: number;
  className?: string;
}

type Entry = { label: string; value: string };
type Size = { w: number; h: number };
type Zone = { left: number; right: number; top: number; bottom: number };
type Drag = { i: number; id: number; dx: number; dy: number; sx: number; sy: number; moved: boolean };
type World = {
  engine: Matter.Engine | null;
  bodies: Matter.Body[];
  sizes: Size[];
  raf: number;
  last: number;
  t0: number;
  drag: Drag | null;
  zone: Zone | null;
  live: boolean;
};
type Latest = {
  onSelect?: FolderFloatProps['onSelect'];
  onOpenChange?: FolderFloatProps['onOpenChange'];
  drift: number;
  reduce: boolean;
};

const DEFAULT_ITEMS: FolderFloatItem[] = ['Étudiant', 'Python', 'JavaScript', 'Docker'];
const PAD = 4;
const CHAR = 6.2;
const GAP = 12;
const ROW = 52;
const DRAG_MIN = 4;
const ZONE_PAD = 8;

const jitter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

const layout = (list: Entry[], spread: number, lift: number, tilt: number, sizes: (Size | null)[]) => {
  const rows: { items: { i: number; pw: number }[]; width: number }[] = [];
  let row: { i: number; pw: number }[] = [];
  let width = 0;
  list.forEach((item, i) => {
    const pw = sizes[i]?.w ?? PAD + item.label.length * CHAR;
    if (row.length && width + GAP + pw > spread * 2) {
      rows.push({ items: row, width });
      row = [];
      width = 0;
    }
    row.push({ i, pw });
    width += (row.length > 1 ? GAP : 0) + pw;
  });
  if (row.length) rows.push({ items: row, width });

  const positions: { x: number; y: number; r: number }[] = [];
  rows.forEach((currentRow, rowIndex) => {
    let x = -currentRow.width / 2;
    const shift = (rowIndex % 2 ? 1 : -1) * Math.min(16, spread * 0.1);
    currentRow.items.forEach(({ i, pw }) => {
      const random = jitter(i);
      positions[i] = {
        x: x + pw / 2 + shift + (random - 0.5) * 6,
        y: -lift - rowIndex * ROW - random * 6,
        r: tilt * (random * 2 - 1)
      };
      x += pw + GAP;
    });
  });
  return positions;
};

function FolderFloat({
  items = DEFAULT_ITEMS,
  label = 'À propos de moi',
  sublabel = '',
  trigger = 'hover',
  defaultOpen = false,
  closeOnSelect = true,
  physics = true,
  drift = 0.5,
  onSelect,
  onOpenChange,
  folderColor = 'var(--color-ink-2)',
  frontColor = 'var(--color-ink-2)',
  paperColor = 'var(--color-paper)',
  itemColor = 'var(--color-paper)',
  itemTextColor = 'var(--color-ink)',
  labelColor = 'var(--color-paper)',
  width = 200,
  height = 148,
  radius = 14,
  spread = 180,
  lift = 26,
  tilt = 8,
  flapAngle = 34,
  restAngle = 16,
  openDuration = 520,
  stagger = 45,
  bounce = 0.3,
  className = ''
}: FolderFloatProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [popped, setPopped] = useState(-1);
  const [sizes, setSizes] = useState<Size[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const world = useRef<World>({
    engine: null,
    bodies: [],
    sizes: [],
    raf: 0,
    last: 0,
    t0: 0,
    drag: null,
    zone: null,
    live: false
  });
  const latest = useRef<Latest>({ drift, reduce: false });
  const popTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const liveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const list = useMemo<Entry[]>(
    () => items.map(item => (typeof item === 'string' ? { label: item, value: item } : item)),
    [items]
  );
  const count = list.length;
  const sub = sublabel || `${count} ${count === 1 ? 'note' : 'notes'}`;
  const positions = useMemo(() => layout(list, spread, lift, tilt, sizes), [list, spread, lift, tilt, sizes]);
  const labelsKey = list.map(item => item.label).join('|');

  useLayoutEffect(() => {
    latest.current = { ...latest.current, onSelect, onOpenChange, drift };
  }, [onSelect, onOpenChange, drift]);

  useLayoutEffect(() => {
    const measure = () => {
      const next = pillRefs.current.slice(0, count).map(el => (el ? { w: el.offsetWidth, h: el.offsetHeight } : null));
      if (next.some(size => !size)) return;
      const measured = next as Size[];
      setSizes(previous =>
        previous.length === measured.length &&
        previous.every((size, index) => size.w === measured[index].w && size.h === measured[index].h)
          ? previous
          : measured
      );
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [count, labelsKey]);

  const stopPhysics = useCallback(() => {
    const currentWorld = world.current;
    clearTimeout(liveTimer.current);
    cancelAnimationFrame(currentWorld.raf);
    currentWorld.raf = 0;
    if (currentWorld.engine) {
      currentWorld.bodies.forEach((body, index) => {
        const element = pillRefs.current[index];
        if (!element) return;
        element.style.setProperty('--x', `${body.position.x.toFixed(1)}px`);
        element.style.setProperty('--y', `${(body.position.y - currentWorld.sizes[index].h / 2).toFixed(1)}px`);
      });
      Composite.clear(currentWorld.engine.world, false, true);
      Engine.clear(currentWorld.engine);
      currentWorld.engine = null;
    }
    currentWorld.bodies = [];
    currentWorld.drag = null;
    currentWorld.live = false;
    rootRef.current?.removeAttribute('data-live');
  }, []);

  const startPhysics = useCallback(() => {
    const currentWorld = world.current;
    if (currentWorld.engine) return;
    const elements = pillRefs.current.slice(0, count);
    if (elements.some(element => !element)) return;

    const engine = Engine.create({ gravity: { x: 0, y: 0 } });
    engine.enableSleeping = false;
    currentWorld.engine = engine;
    currentWorld.sizes = (elements as HTMLButtonElement[]).map(element => ({
      w: element.offsetWidth,
      h: element.offsetHeight
    }));
    const ys = positions.map(position => position.y);
    const zone = {
      left: -spread - ZONE_PAD,
      right: spread + ZONE_PAD,
      top: Math.min(...ys) - ZONE_PAD,
      bottom: -lift + Math.max(...currentWorld.sizes.map(size => size.h))
    };
    currentWorld.zone = zone;
    currentWorld.bodies = elements.map((_, index) => {
      const { w: bodyWidth, h: bodyHeight } = currentWorld.sizes[index];
      const body = Bodies.rectangle(positions[index].x, positions[index].y + bodyHeight / 2, bodyWidth, bodyHeight, {
        chamfer: { radius: Math.min(bodyHeight / 2 - 1, 16) },
        restitution: 0.55,
        friction: 0,
        frictionAir: 0.08,
        inertia: Infinity
      });
      (body as Matter.Body & { plugin: { phase: number } }).plugin = { phase: jitter(index) * Math.PI * 2 };
      return body;
    });

    const wallThickness = 80;
    const walls = [
      Bodies.rectangle(
        (zone.left + zone.right) / 2,
        zone.top - wallThickness / 2,
        zone.right - zone.left + 2 * wallThickness,
        wallThickness,
        { isStatic: true }
      ),
      Bodies.rectangle(
        (zone.left + zone.right) / 2,
        zone.bottom + wallThickness / 2,
        zone.right - zone.left + 2 * wallThickness,
        wallThickness,
        { isStatic: true }
      ),
      Bodies.rectangle(
        zone.left - wallThickness / 2,
        (zone.top + zone.bottom) / 2,
        wallThickness,
        zone.bottom - zone.top + 2 * wallThickness,
        { isStatic: true }
      ),
      Bodies.rectangle(
        zone.right + wallThickness / 2,
        (zone.top + zone.bottom) / 2,
        wallThickness,
        zone.bottom - zone.top + 2 * wallThickness,
        { isStatic: true }
      )
    ];
    Composite.add(engine.world, [...currentWorld.bodies, ...walls]);
    currentWorld.live = true;
    currentWorld.last = 0;
    currentWorld.t0 = 0;
    rootRef.current?.setAttribute('data-live', '');

    const tick = (now: number) => {
      const state = world.current;
      if (!state.engine) return;
      const delta = state.last ? Math.min(32, now - state.last) : 16;
      state.last = now;
      if (!state.t0) state.t0 = now;
      const time = (now - state.t0) / 1000;
      const force = latest.current.drift * 0.00005 * Math.min(1, time / 2);
      state.bodies.forEach((body, index) => {
        if (state.drag?.i === index) return;
        const phase = (body as Matter.Body & { plugin: { phase: number } }).plugin.phase;
        Body.applyForce(body, body.position, {
          x: Math.sin(time * 0.9 + phase) * force * body.mass,
          y: Math.cos(time * 1.3 + phase * 1.7) * force * body.mass
        });
      });
      Engine.update(state.engine, delta);
      state.bodies.forEach((body, index) => {
        const element = pillRefs.current[index];
        if (!element) return;
        element.style.setProperty('--x', `${body.position.x.toFixed(1)}px`);
        element.style.setProperty('--y', `${(body.position.y - state.sizes[index].h / 2).toFixed(1)}px`);
      });
      state.raf = requestAnimationFrame(tick);
    };
    currentWorld.raf = requestAnimationFrame(tick);
  }, [count, lift, positions, spread]);

  const changeOpen = useCallback(
    (next: boolean) => {
      if (!next) stopPhysics();
      setOpen(previous => {
        if (previous === next) return previous;
        latest.current.onOpenChange?.(next);
        return next;
      });
    },
    [stopPhysics]
  );

  useEffect(() => {
    clearTimeout(liveTimer.current);
    if (!open || !physics || latest.current.reduce) {
      if (!open || !physics) stopPhysics();
      return undefined;
    }
    liveTimer.current = setTimeout(startPhysics, openDuration + (count - 1) * stagger + 80);
    return () => clearTimeout(liveTimer.current);
  }, [open, physics, openDuration, stagger, count, startPhysics, stopPhysics]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      latest.current.reduce = query.matches;
      if (query.matches) stopPhysics();
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [stopPhysics]);

  useEffect(
    () => () => {
      clearTimeout(popTimer.current);
      stopPhysics();
    },
    [stopPhysics]
  );

  const pick = (item: Entry, index: number) => {
    latest.current.onSelect?.(item.value, index);
    clearTimeout(popTimer.current);
    setPopped(index);
    popTimer.current = setTimeout(() => setPopped(-1), 320);
    if (closeOnSelect) changeOpen(false);
  };

  const pointerAt = (event: PointerEvent<HTMLButtonElement>) => {
    const rect = anchorRef.current?.getBoundingClientRect();
    return rect ? { x: event.clientX - rect.left, y: event.clientY - rect.top } : { x: 0, y: 0 };
  };

  const down = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    const currentWorld = world.current;
    if (!currentWorld.live || event.button !== 0) return;
    const body = currentWorld.bodies[index];
    if (!body) return;
    const point = pointerAt(event);
    currentWorld.drag = {
      i: index,
      id: event.pointerId,
      dx: body.position.x - point.x,
      dy: body.position.y - point.y,
      sx: event.clientX,
      sy: event.clientY,
      moved: false
    };
    if (event.currentTarget.isConnected) event.currentTarget.setPointerCapture(event.pointerId);
  };

  const move = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    const currentWorld = world.current;
    const drag = currentWorld.drag;
    if (!drag || drag.i !== index || drag.id !== event.pointerId) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.sx, event.clientY - drag.sy) >= DRAG_MIN) {
      drag.moved = true;
      event.currentTarget.setAttribute('data-drag', '');
    }
    if (!drag.moved) return;
    const body = currentWorld.bodies[index];
    const { w: bodyWidth, h: bodyHeight } = currentWorld.sizes[index];
    const zone = currentWorld.zone;
    if (!body || !zone) return;
    const point = pointerAt(event);
    const x = Math.min(zone.right - bodyWidth / 2, Math.max(zone.left + bodyWidth / 2, point.x + drag.dx));
    const y = Math.min(zone.bottom - bodyHeight / 2, Math.max(zone.top + bodyHeight / 2, point.y + drag.dy));
    Body.setVelocity(body, { x: (x - body.position.x) * 0.6, y: (y - body.position.y) * 0.6 });
    Body.setPosition(body, { x, y });
  };

  const up = (event: PointerEvent<HTMLButtonElement>, index: number, item: Entry) => {
    const currentWorld = world.current;
    const drag = currentWorld.drag;
    if (!drag || drag.i !== index || drag.id !== event.pointerId) return;
    currentWorld.drag = null;
    event.currentTarget.removeAttribute('data-drag');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!drag.moved && event.type === 'pointerup') pick(item, index);
  };

  const hover = trigger === 'hover';
  const style = {
    '--ff-w': `${width}px`,
    '--ff-h': `${height}px`,
    '--ff-r': `${radius}px`,
    '--ff-back': folderColor,
    '--ff-front': frontColor,
    '--ff-paper': paperColor,
    '--ff-item': itemColor,
    '--ff-item-ink': itemTextColor,
    '--ff-label': labelColor,
    '--ff-spread': `${spread}px`,
    '--ff-lift': `${lift}px`,
    '--ff-angle': `${flapAngle}deg`,
    '--ff-rest': `${restAngle}deg`,
    '--ff-open': `${openDuration}ms`,
    '--ff-close': `${Math.round(openDuration * 0.6)}ms`,
    '--ff-stagger': `${stagger}ms`,
    '--ff-n': count,
    '--ff-spring': `cubic-bezier(0.34, ${(1 + bounce * 1.9).toFixed(2)}, 0.64, 1)`
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`folder-float${className ? ` ${className}` : ''}`}
      data-open={open ? '' : undefined}
      data-physics={physics ? '' : undefined}
      data-trigger={trigger}
      onPointerEnter={hover ? () => changeOpen(true) : undefined}
      onPointerLeave={hover ? () => !world.current.drag && changeOpen(false) : undefined}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          changeOpen(false);
        }
      }}
      style={style}
    >
      <div ref={anchorRef} className="folder-float__items">
        {list.map((item, index) => {
          const position = positions[index];
          return (
            <button
              key={`${item.value}-${index}`}
              ref={element => {
                pillRefs.current[index] = element;
              }}
              type="button"
              className="folder-float__item"
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              data-pop={popped === index ? '' : undefined}
              style={
                {
                  '--i': index,
                  '--x': `${position.x.toFixed(1)}px`,
                  '--y': `${position.y.toFixed(1)}px`,
                  '--r': `${position.r.toFixed(2)}deg`
                } as CSSProperties
              }
              onPointerDown={event => down(event, index)}
              onPointerMove={event => move(event, index)}
              onPointerUp={event => up(event, index, item)}
              onPointerCancel={event => up(event, index, item)}
              onClick={event => {
                if (!world.current.live || event.detail === 0) pick(item, index);
              }}
            >
              <span className="folder-float__drift">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="folder-float__folder">
        <span className="folder-float__back" aria-hidden="true" />
        <span className="folder-float__paper" aria-hidden="true" />
        <span className="folder-float__front" aria-hidden="true">
          <span className="folder-float__label">{label}</span>
          <span className="folder-float__sub">{sub}</span>
        </span>
        <button
          type="button"
          className="folder-float__trigger"
          aria-expanded={open}
          aria-label={`${label}, ${sub}`}
          onClick={() => changeOpen(!open)}
        />
      </div>
    </div>
  );
}

export default FolderFloat;
