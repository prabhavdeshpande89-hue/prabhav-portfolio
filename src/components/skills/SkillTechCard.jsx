import { useRef } from "react";
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const SPRING_CONFIG = { stiffness: 185, damping: 22, mass: 0.6 };
const MAX_TILT = 5;

function SkillTechCard({ skill, index = 0, onClick }) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const smoothRotateX = useSpring(rotateX, SPRING_CONFIG);
  const smoothRotateY = useSpring(rotateY, SPRING_CONFIG);
  const sheenBg = useMotionTemplate`radial-gradient(190px circle at ${sheenX}% ${sheenY}%, rgba(34, 211, 238, 0.16), transparent 72%)`;

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * MAX_TILT * 2);
    rotateY.set((px - 0.5) * MAX_TILT * 2);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const Icon = skill.icon;

  return (
    <Motion.div
      className="skills-tech-tilt"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.028, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Motion.button
        ref={cardRef}
        type="button"
        className="skills-tech-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        aria-label={`${skill.name}${skill.categoryTitle ? ` — ${skill.categoryTitle}` : ""}`}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
              }
        }
      >
        {!shouldReduceMotion && (
          <Motion.div
            className="skills-tech-sheen"
            aria-hidden="true"
            style={{ background: sheenBg }}
          />
        )}

        <div className="skills-tech-inner">
          <span className="skills-tech-icon-wrap" aria-hidden="true">
            <Icon
              className="skills-tech-icon"
              style={{ color: skill.color }}
            />
          </span>
          <span className="skills-tech-name">{skill.name}</span>
        </div>
      </Motion.button>
    </Motion.div>
  );
}

export default SkillTechCard;
