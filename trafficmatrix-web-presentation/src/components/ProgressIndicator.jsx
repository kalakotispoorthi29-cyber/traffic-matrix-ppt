import { motion } from 'framer-motion';

export default function ProgressIndicator({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div className="progress-track" aria-hidden="true">
      <motion.div
        className="progress-fill"
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 22 }}
      />
    </div>
  );
}
