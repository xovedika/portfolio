import { motion, useInView } from "framer-motion";
import { type CSSProperties, type ReactNode, useRef } from "react";

type Props = {
  id: string;
  realmLabel: string;
  realmIndex: number;
  accent: string;
  children: ReactNode;
};

export function RealmSection({ id, realmLabel, realmIndex, accent, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.45, margin: "-10% 0px" });

  return (
    <section
      ref={ref}
      id={id}
      className="realm"
      style={{ "--realm-accent": accent } as CSSProperties}
      data-active={inView}
    >
      <motion.div
        className="realm-warp"
        initial={false}
        animate={
          inView
            ? { scale: 1, opacity: 1, filter: "blur(0px)", rotateX: 0 }
            : { scale: 0.88, opacity: 0.35, filter: "blur(6px)", rotateX: 8 }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="realm-tag"
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Realm {realmIndex.toString().padStart(2, "0")} · {realmLabel}
        </motion.span>
        {children}
      </motion.div>
    </section>
  );
}
