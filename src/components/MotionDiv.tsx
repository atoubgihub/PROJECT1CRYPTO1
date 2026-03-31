'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

type MotionDivProps = HTMLMotionProps<'div'> & {
  children: React.ReactNode;
  className?: string;
};

export default function MotionDiv({ children, ...props }: MotionDivProps) {
  return <motion.div {...props}>{children}</motion.div>;
}
