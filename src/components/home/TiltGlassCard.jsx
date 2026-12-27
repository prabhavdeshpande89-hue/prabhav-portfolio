import { useRef } from "react";
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const SPRING_CONFIG = { stiffness: 180, damping: 22, mass: 0.6 };

function TiltGlassCard({
  children,
  className = "",
  maxTilt = 4,
  delay = 0,
}) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, SPRING_CONFIG);
  const smoothRotateY = useSpring(rotateY, SPRING_CONFIG);

  const sheenBackground = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(34, 211, 238, 0.14), transparent 72%)`;

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Motion.div
      className="home-tilt-wrapper"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Motion.article
        ref={cardRef}
        className={`home-glass-card ${className}`.trim()}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
            className="home-card-sheen"
            aria-hidden="true"
            style={{ background: sheenBackground }}
          />
        )}
        <div className="home-card-content">{children}</div>
      </Motion.article>
    </Motion.div>
  );
}

export default TiltGlassCard;
