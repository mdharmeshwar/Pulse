import { Toaster } from 'react-hot-toast';
import { UserProvider } from '@/context/UserContext';
import { useUser } from '@/hooks/useUser';
import AnimatedBackground from '@/components/AnimatedBackground';
import AuthScreen from '@/pages/AuthScreen';
import Dashboard from '@/pages/Dashboard';

function AppContent() {
  const { user } = useUser();
  return (
    <>
      <AnimatedBackground />
      {user ? <Dashboard /> : <AuthScreen />}
    </>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 2500,
          style: {
            background: 'rgba(21, 21, 42, 0.9)',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
            fontSize: '13px',
            borderRadius: '12px',
          },
        }}
      />
    </UserProvider>
  );
}
