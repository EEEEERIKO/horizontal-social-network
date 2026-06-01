import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavigationBar, NavTab } from './components/NavigationBar';
import { HomeFeed } from './components/screens/HomeFeed';
import { DiscoveryScreen } from './components/screens/DiscoveryScreen';
import { UploadFlow } from './components/screens/UploadFlow';
import { MessagesScreen } from './components/screens/MessagesScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isLoading, setIsLoading] = useState(false);

  const handleTabChange = (tab: NavTab) => {
    if (tab === activeTab) return;

    setIsLoading(true);
    setActiveTab(tab);

    // Reset loading after animation
    setTimeout(() => setIsLoading(false), 300);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeFeed />;
      case 'discovery':
        return <DiscoveryScreen />;
      case 'upload':
        return <UploadFlow onComplete={() => setActiveTab('home')} />;
      case 'messages':
        return <MessagesScreen />;
      case 'profile':
        return <SettingsScreen />;
      default:
        return <HomeFeed />;
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Premium Dark Background with Cinematic Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Animated gradient orbs for depth */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Subtle grid pattern overlay */}
      <div className="fixed inset-0 opacity-[0.015]" style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area with Smooth Transitions */}
      <div className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1], // Custom easing for premium feel
            }}
            className="w-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation with Glass Effect */}
      <NavigationBar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Bottom gradient fade for content under nav */}
      <div className="fixed bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none z-30" />
    </div>
  );
}