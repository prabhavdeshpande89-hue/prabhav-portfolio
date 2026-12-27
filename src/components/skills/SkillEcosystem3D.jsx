import { useEffect, useMemo, useRef, useState } from "react";
import { FEATURED_ORBIT_NODES, SKILL_CATEGORIES } from "./skillsData";

function buildRings(activeCategory) {
  let sourceNodes = FEATURED_ORBIT_NODES;

  if (activeCategory !== "all") {
    const cat = SKILL_CATEGORIES.find((c) => c.id === activeCategory);
    if (cat) {
      sourceNodes = cat.skills.map((skill) => ({
        ...skill,
        categoryId: cat.id,
        categoryLabel: cat.title,
      }));
    }
  }

  // Single spacious orbital ring (up to 8 evenly spaced nodes) guarantees
  // zero bubble or label overlap at every rotation angle and viewport size.
  const ringNodes = sourceNodes.slice(0, 8);

  return [
    {
      id: "outer",
      rxFactor: 0.42,
      ryFactor: 0.4,
      speed: 0.00012,
      initialPhase: -Math.PI / 2,
      nodes: ringNodes,
    },
  ];
}

function getShortLabel(name) {
  const map = {
    "Frontend–Backend Integration": "Full Stack",
    "Satellite Data Analysis": "Satellite Data",
    "Google Earth Engine": "Earth Engine",
    "Automated Web Testing": "Web Testing",
    "Real-world Project Experience": "Projects",
    "Statistical Analysis": "Statistics",
    "Prompt Engineering": "Prompt Eng.",
    "Computer Vision": "Comp. Vision",
    "Object Detection": "Obj. Detection",
    "LLM Integration": "LLMs",
    "RBAC Implementation": "RBAC",
    "Cloud Deployment": "Cloud Deploy",
    "Microsoft Excel": "Excel",
    "MongoDB Atlas": "MongoDB",
    "Page Object Model": "POM",
    "Team Collaboration": "Teamwork",
    "Continuous Learning": "Learning",
    "Problem Solving": "Problem Solve",
    "Antigravity IDE": "Antigravity",
  };
  return map[name] || name;
}

function SkillEcosystem3D({
  activeCategory,
  activeSkillName,
  onSelectCategory,
  onHoverSkill,
}) {
  const stageRef = useRef(null);
  const nodeRefs = useRef([]);
  const lineRefs = useRef([]);
  const ellipseRefs = useRef([]);
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });
  const pausedRef = useRef(false);

  const [hoveredNode, setHoveredNode] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const rings = useMemo(() => buildRings(activeCategory), [activeCategory]);

  const flatNodes = useMemo(() => {
    const list = [];
    rings.forEach((ring, ringIdx) => {
      ring.nodes.forEach((node, idx) => {
        const angle = ring.initialPhase + (idx * Math.PI * 2) / ring.nodes.length;
        list.push({
          ...node,
          ringIdx,
          rxFactor: ring.rxFactor,
          ryFactor: ring.ryFactor,
          speed: ring.speed,
          baseAngle: angle,
        });
      });
    });
    return list;
  }, [rings]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    // Reset stale DOM refs when category node list changes
    nodeRefs.current = nodeRefs.current.slice(0, flatNodes.length);
    lineRefs.current = lineRefs.current.slice(0, flatNodes.length);
    ellipseRefs.current = ellipseRefs.current.slice(0, rings.length);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = motionQuery.matches;

    let width = stage.clientWidth || 480;
    let height = stage.clientHeight || 460;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = null;

    const positionAll = () => {
      const cx = width * 0.5;
      const cy = height * 0.48;
      const isCompact = width < 400 || height < 360;
      const padX = isCompact ? 42 : 56;
      const padY = isCompact ? 48 : 60;
      const maxRx = Math.max(72, cx - padX);
      const maxRy = Math.max(72, cy - padY);
      const span = Math.min(width, height);

      rings.forEach((ring, idx) => {
        const el = ellipseRefs.current[idx];
        if (!el) return;
        const rx = Math.min(maxRx, span * ring.rxFactor);
        const ry = Math.min(maxRy, span * ring.ryFactor);
        el.setAttribute("cx", String(cx + pointerRef.current.x * (idx + 1) * 1.6));
        el.setAttribute("cy", String(cy + pointerRef.current.y * (idx + 1) * 1.4));
        el.setAttribute("rx", String(rx));
        el.setAttribute("ry", String(ry));
      });

      flatNodes.forEach((node, idx) => {
        const angle = prefersReduced
          ? node.baseAngle
          : node.baseAngle + elapsed * node.speed;

        const rx = Math.min(maxRx, span * node.rxFactor);
        const ry = Math.min(maxRy, span * node.ryFactor);
        const depth = (Math.sin(angle) + 1) * 0.5;

        const px =
          cx +
          Math.cos(angle) * rx +
          pointerRef.current.x * (node.ringIdx + 1) * 2.2;
        const py =
          cy +
          Math.sin(angle) * ry +
          pointerRef.current.y * (node.ringIdx + 1) * 1.8;

        const scale = 0.91 + depth * 0.14;
        const opacity = 0.88 + depth * 0.12;

        const nodeEl = nodeRefs.current[idx];
        if (nodeEl) {
          nodeEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          nodeEl.style.opacity = opacity.toFixed(3);
          nodeEl.style.zIndex = nodeEl.matches(":hover, :focus-visible")
            ? "10"
            : String(Math.round(3 + depth * 4));
        }

        const lineEl = lineRefs.current[idx];
        if (lineEl) {
          lineEl.setAttribute("x1", String(cx));
          lineEl.setAttribute("y1", String(cy));
          lineEl.setAttribute("x2", px.toFixed(1));
          lineEl.setAttribute("y2", py.toFixed(1));
        }
      });
    };

    const ro = new ResizeObserver(() => {
      width = stage.clientWidth || 480;
      height = stage.clientHeight || 460;
      positionAll();
    });
    ro.observe(stage);

    const tick = (now) => {
      const dt = Math.min(now - lastTime, 60);
      lastTime = now;

      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.06;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.06;

      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt;
      }

      positionAll();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
      positionAll();
    };

    motionQuery.addEventListener("change", handleMotionChange);
    positionAll();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [flatNodes, rings]);

  const handlePointerMove = (e) => {
    if (!stageRef.current || e.pointerType !== "mouse") return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
    setIsPaused(false);
    setHoveredNode(null);
    onHoverSkill?.(null);
  };

  const activeCategoryLabel =
    activeCategory === "all"
      ? "Featured Ecosystem"
      : SKILL_CATEGORIES.find((c) => c.id === activeCategory)?.shortTitle ||
        "Ecosystem";

  const ActiveIcon = hoveredNode?.icon;

  return (
    <div
      className="skills-eco-panel"
      aria-label="Interactive 3D technology ecosystem"
    >
      <div className="skills-eco-top">
        <span className="skills-eco-label">{activeCategoryLabel}</span>
        <span className="skills-eco-status">
          {isPaused ? "Paused" : `${flatNodes.length} orbital nodes`}
        </span>
      </div>

      <div
        ref={stageRef}
        className="skills-eco-stage"
        onPointerMove={handlePointerMove}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={handlePointerLeave}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsPaused(false);
            setHoveredNode(null);
            onHoverSkill?.(null);
          }
        }}
      >
        {/* Orbital rings & hairline connecting lines */}
        <svg className="skills-eco-svg" aria-hidden="true">
          {rings.map((ring, idx) => (
            <ellipse
              key={`${activeCategory}-${ring.id}`}
              ref={(el) => {
                ellipseRefs.current[idx] = el;
              }}
              fill="none"
              stroke={
                idx === rings.length - 1
                  ? "rgba(34, 211, 238, 0.22)"
                  : "rgba(34, 211, 238, 0.16)"
              }
              strokeWidth="1.2"
              strokeDasharray={idx === 0 && rings.length > 1 ? "5 6" : undefined}
            />
          ))}

          {flatNodes.map((node, idx) => {
            const isHighlighted =
              hoveredNode?.name === node.name ||
              activeSkillName === node.name;
            return (
              <line
                key={`line-${activeCategory}-${node.name}`}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                stroke={
                  isHighlighted
                    ? "rgba(34, 211, 238, 0.6)"
                    : "rgba(34, 211, 238, 0.12)"
                }
                strokeWidth={isHighlighted ? "1.6" : "1"}
              />
            );
          })}
        </svg>

        {/* Central PD Stack Hub */}
        <div className="skills-eco-core" aria-hidden="true">
          <span className="skills-eco-core-ring" />
          <span className="skills-eco-core-title">PD</span>
          <span className="skills-eco-core-sub">Stack</span>
        </div>

        {/* Large Orbital Technology Bubbles */}
        {flatNodes.map((node, idx) => {
          const Icon = node.icon;
          const isMatched =
            hoveredNode?.name === node.name || activeSkillName === node.name;

          return (
            <button
              key={`${activeCategory}-${node.name}`}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              type="button"
              className={`skills-eco-node ${isMatched ? "is-highlighted" : ""}`}
              aria-label={`${node.name} — ${node.categoryLabel}`}
              onMouseEnter={() => {
                setHoveredNode(node);
                onHoverSkill?.(node.name);
              }}
              onFocus={() => {
                setHoveredNode(node);
                onHoverSkill?.(node.name);
              }}
              onClick={() => onSelectCategory(node.categoryId)}
            >
              <span className="skills-eco-bubble">
                <Icon
                  className="skills-eco-bubble-icon"
                  style={{ color: node.color }}
                  aria-hidden="true"
                />
              </span>
              <span className="skills-eco-node-label">
                {getShortLabel(node.name)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Interactive Readout */}
      <div className="skills-eco-tooltip" aria-live="polite">
        {hoveredNode ? (
          <>
            <span className="skills-eco-tip-name">
              {ActiveIcon && (
                <ActiveIcon
                  style={{ color: hoveredNode.color, fontSize: "1.05rem" }}
                  aria-hidden="true"
                />
              )}
              <span>{hoveredNode.name}</span>
            </span>
            <span className="skills-eco-tip-cat">
              {hoveredNode.categoryLabel}
            </span>
          </>
        ) : (
          <span className="skills-eco-tip-hint">
            Hover to pause &amp; inspect · Click any orbit to explore
          </span>
        )}
      </div>
    </div>
  );
}

export default SkillEcosystem3D;
