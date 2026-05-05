import { motion } from "framer-motion";

export const GlassCard = ({ children, className = "", ...props }) => (
  <motion.div
    className={`glass-card p-6 sm:p-8 ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    {...props}
  >
    {children}
  </motion.div>
);

export const BentoItem = ({ children, className = "", ...props }) => (
  <div className={`bento-item ${className}`} {...props}>
    {children}
  </div>
);
