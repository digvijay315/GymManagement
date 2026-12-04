import { motion } from 'framer-motion';

/**
 * Gym image container with a smooth Framer Motion curtain reveal animation
 * and subtle scale settle when entering the viewport (or immediately on mount).
 */
export default function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  curtainColor = '#FF4D2E',
  direction = 'right',
  immediate = false,
  delay = 0,
  children,
}) {
  const isVertical = direction === 'up' || direction === 'down';

  const curtainInitial = isVertical
    ? { scaleY: 1 }
    : { scaleX: 1 };

  const curtainTarget = isVertical
    ? { scaleY: 0 }
    : { scaleX: 0 };

  const originMap = {
    right: 'right',
    left: 'left',
    up: 'top',
    down: 'bottom',
  };

  const primaryOrigin = originMap[direction] || 'right';

  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } };

  return (
    <motion.div
      {...triggerProps}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Underlying gym photograph with gentle zoom settle */}
      <motion.img
        src={src}
        alt={alt}
        variants={{
          hidden: { scale: 1.14, opacity: 0.85 },
          visible: {
            scale: 1,
            opacity: 1,
            transition: {
              duration: 0.95,
              delay: delay + 0.12,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgClassName}`}
      />

      {/* Optional overlay badges / captions */}
      {children}

      {/* Secondary soft slate curtain */}
      <motion.div
        variants={{
          hidden: curtainInitial,
          visible: {
            ...curtainTarget,
            transition: {
              duration: 0.72,
              delay: delay + 0.1,
              ease: [0.77, 0, 0.175, 1],
            },
          },
        }}
        style={{ transformOrigin: primaryOrigin }}
        className="pointer-events-none absolute inset-0 z-10 bg-slate-900"
      />

      {/* Primary accent curtain */}
      <motion.div
        variants={{
          hidden: curtainInitial,
          visible: {
            ...curtainTarget,
            transition: {
              duration: 0.65,
              delay,
              ease: [0.77, 0, 0.175, 1],
            },
          },
        }}
        style={{
          transformOrigin: primaryOrigin,
          backgroundColor: curtainColor,
        }}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </motion.div>
  );
}
