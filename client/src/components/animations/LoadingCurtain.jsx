import { motion } from 'motion/react';
import { Mountain } from 'lucide-react';

export default function LoadingCurtain({ label = 'Opening the quiet valleys...' }) {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center bg-cream px-6 py-24 text-center">
      <motion.div
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex h-12 w-12 items-center justify-center border border-forest/20 text-forest">
          <Mountain className="h-5 w-5" />
        </div>
        <p className="font-serif text-xl italic text-forest">{label}</p>
      </motion.div>
    </div>
  );
}
