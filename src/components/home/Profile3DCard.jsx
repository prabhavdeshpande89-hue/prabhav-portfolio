import { useRef } from "react";
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import profile from "../../assets/profile.png";

const SPRING_CONFIG = { stiffness: 150, damping: 20, mass: 0.7 };
const MAX_TILT = 7;

function Profile3DCard() {
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const smoothRotateX = useSpring(rotateX, SPRING_CONFIG);
  const smoothRotateY = useSpring(rotateY, SPRING_CONFIG);

  const sheenBackground = useMotionTemplate`radial-gradient(260px circle at ${sheenX}% ${sheenY}%, rgba(34, 211, 238, 0.18), transparent 68%)`;

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !stageRef.current) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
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

  return (
    <div className="home-profile-col">
      <Motion.div
        ref={stageRef}
        className="home-profile-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                y: [0, -6, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 6.5, ease: "easeInOut", repeat: Infinity },
              }
        }
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
              }
        }
      >
        <div className="home-profile-aura" aria-hidden="true" />
        <div className="home-profile-orbit" aria-hidden="true" />

        <div className="home-profile-frame">
          <div className="home-profile-image-wrap">
            <img
              src={profile}
              alt="Portrait of Prabhav Deshpande"
              className="home-profile-img"
              loading="eager"
              decoding="async"
            />
            <div className="home-profile-vignette" aria-hidden="true" />
          </div>

          {!shouldReduceMotion && (
            <Motion.div
              className="home-profile-sheen"
              aria-hidden="true"
              style={{ background: sheenBackground }}
            />
          )}
        </div>
      </Motion.div>
    </div>
  );
}

export default Profile3DCard;
