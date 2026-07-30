import { motion } from 'framer-motion';
import { AVATAR_PERSONAS } from '@/constants';
import AvatarFace from './AvatarFace';

interface AvatarProps {
  name: string;
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  className?: string;
  avatarPersonaId?: string;
}

const SIZES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-20 w-20 text-2xl',
};

const DOT_SIZES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-2.5 w-2.5',
  md: 'h-3 w-3',
  lg: 'h-3.5 w-3.5',
  xl: 'h-5 w-5',
};

export default function Avatar({ name, color, size = 'md', online, className = '', avatarPersonaId }: AvatarProps) {
  const initials = name.slice(0, 2).toUpperCase();
  const persona = avatarPersonaId ? AVATAR_PERSONAS.find((p) => p.id === avatarPersonaId) : null;

  return (
    <div className={`relative shrink-0 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl font-semibold text-white shadow-lg ${SIZES[size]}`}
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}cc)`,
          boxShadow: `0 4px 20px ${color}40, inset 0 1px 0 rgba(255,255,255,0.15)`,
        }}
      >
        {persona ? (
          <div className="absolute inset-0">
            <AvatarFace style={persona.style} skin={persona.skinTone} hair={persona.hairColor} />
          </div>
        ) : (
          <>
            <span className="drop-shadow-sm">{initials}</span>
            <div
              className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 hover:opacity-100"
              style={{ background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 60%)` }}
            />
          </>
        )}
      </motion.div>
      {online && (
        <span className={`absolute -bottom-0.5 -right-0.5 ${DOT_SIZES[size]} rounded-full bg-emerald-400 ring-2 ring-ink-900`}>
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring" />
        </span>
      )}
    </div>
  );
}
