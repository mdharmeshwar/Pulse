import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Sparkles, ArrowRight, Zap, Wifi, Shield } from 'lucide-react';
import { useUser } from '@/hooks/useUser';
import { AVATAR_PERSONAS } from '@/constants';
import Avatar from '@/components/Avatar';
import AvatarFace from '@/components/AvatarFace';

const FEATURES = [
  { icon: Zap, title: 'Instant delivery', desc: 'Messages arrive in milliseconds' },
  { icon: Wifi, title: 'Live presence', desc: 'See who is online right now' },
  { icon: Shield, title: 'Room isolated', desc: 'Channels stay separate and clean' },
];

const FEMALE_PERSONAS = AVATAR_PERSONAS.filter((p) => p.gender === 'female');
const MALE_PERSONAS = AVATAR_PERSONAS.filter((p) => p.gender === 'male');

export default function AuthScreen() {
  const { setUser } = useUser();
  const [username, setUsername] = useState('');
  const [personaId, setPersonaId] = useState(AVATAR_PERSONAS[0].id);
  const [loading, setLoading] = useState(false);

  const persona = AVATAR_PERSONAS.find((p) => p.id === personaId)!;
  const previewName = username.trim() || 'You';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed.length < 2) {
      toast.error('Username must be at least 2 characters');
      return;
    }
    if (trimmed.length > 20) {
      toast.error('Username must be 20 characters or fewer');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setUser({
        id: crypto.randomUUID(),
        username: trimmed,
        avatarColor: persona.color,
        avatarPersonaId: persona.id,
      });
      toast.success(`Welcome, ${trimmed}!`);
    }, 600);
  };

  return (
    <div className="relative flex min-h-screen items-start justify-center px-4 py-8 lg:items-center">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full max-w-5xl overflow-hidden rounded-3xl glass-strong shadow-2xl lg:grid-cols-2"
      >
        <div className="relative hidden flex-col justify-between overflow-hidden p-10 lg:flex">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-ink-850 to-ink-900" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-blue-500 glow-brand"
              >
                <Sparkles className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <h1 className="font-display text-2xl font-bold text-white">Pulse</h1>
                <p className="text-xs text-slate-400">Real-time communication</p>
              </div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-16 font-display text-4xl font-bold leading-tight text-white"
            >
              Where conversations <span className="gradient-text">come alive</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 max-w-sm text-slate-400"
            >
              A modern chat platform with live messaging, typing indicators, and room-based channels — built for teams that move fast.
            </motion.p>
          </div>

          <div className="relative space-y-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 rounded-2xl glass p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15">
                  <f.icon className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{f.title}</p>
                  <p className="text-xs text-slate-500">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col justify-center p-8 sm:p-10">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-6 text-center">
              <div className="mb-4 flex justify-center lg:hidden">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-blue-500 glow-brand">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
              </div>
              <h2 className="font-display text-2xl font-bold text-white">Join the conversation</h2>
              <p className="mt-1.5 text-sm text-slate-400">Pick an avatar and a name to get started</p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
              className="mb-5 flex flex-col items-center"
            >
              <Avatar
                name={previewName}
                color={persona.color}
                size="xl"
                avatarPersonaId={persona.id}
              />
              <AnimatePresence mode="wait">
                <motion.p
                  key={previewName + personaId}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-3 font-medium text-slate-200"
                >
                  {previewName}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="username" className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. dharmeshwar"
                  maxLength={20}
                  autoFocus
                  className="w-full rounded-xl border border-white/10 bg-ink-800/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 transition-all focus:border-brand-400/50 focus:bg-ink-800 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  Choose your avatar
                </p>

                <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-slate-600">She / Her</p>
                <div className="mb-3 grid grid-cols-6 gap-2">
                  {FEMALE_PERSONAS.map((p) => (
                    <motion.button
                      key={p.id}
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setPersonaId(p.id)}
                      className="flex flex-col items-center gap-1"
                      aria-label={`Select avatar ${p.label}`}
                    >
                      <div
                        className={`h-11 w-11 overflow-hidden rounded-2xl transition-all ${
                          personaId === p.id
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-850'
                            : 'ring-1 ring-white/10'
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`,
                          boxShadow: personaId === p.id ? `0 0 16px ${p.color}80` : undefined,
                        }}
                      >
                        <AvatarFace style={p.style} skin={p.skinTone} hair={p.hairColor} />
                      </div>
                      <span className={`text-[9px] font-medium truncate ${personaId === p.id ? 'text-white' : 'text-slate-500'}`}>
                        {p.label}
                      </span>
                    </motion.button>
                  ))}
                </div>

                <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-slate-600">He / Him</p>
                <div className="grid grid-cols-6 gap-2">
                  {MALE_PERSONAS.map((p) => (
                    <motion.button
                      key={p.id}
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setPersonaId(p.id)}
                      className="flex flex-col items-center gap-1"
                      aria-label={`Select avatar ${p.label}`}
                    >
                      <div
                        className={`h-11 w-11 overflow-hidden rounded-2xl transition-all ${
                          personaId === p.id
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-850'
                            : 'ring-1 ring-white/10'
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`,
                          boxShadow: personaId === p.id ? `0 0 16px ${p.color}80` : undefined,
                        }}
                      >
                        <AvatarFace style={p.style} skin={p.skinTone} hair={p.hairColor} />
                      </div>
                      <span className={`text-[9px] font-medium truncate ${personaId === p.id ? 'text-white' : 'text-slate-500'}`}>
                        {p.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-brand-500/30 disabled:opacity-60"
              >
                {loading ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                  />
                ) : (
                  <>
                    Enter Pulse
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-600">
              No account needed — your identity is saved on this device.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
