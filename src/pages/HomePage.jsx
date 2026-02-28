import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useBlueprint } from "../context/BlueprintContext.jsx";

const HomePage = () => {
  const navigate = useNavigate();
  const { loadDemoBlueprint } = useBlueprint();

  const handleScanNow = () => {
    navigate("/scan");
  };

  const handleTryDemo = () => {
    loadDemoBlueprint();
    navigate("/ar-navigation");
  };

  return (
    <div className="min-h-screen gradient-radial-hero ar-grid">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center pt-20">
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-accent/5 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass neon-border text-xs font-medium text-primary mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-neon" />
            AR-Powered Indoor Navigation
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
            <span className="text-foreground">Navigate</span>
            <br />
            <span className="text-gradient">Any Building</span>
            <br />
            <span className="text-foreground">in AR</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Scan a QR code, point your camera, and follow the 3D arrows to your destination. No GPS needed — pure augmented reality navigation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleScanNow}
              className="px-8 py-4 rounded-2xl gradient-primary text-primary-foreground font-semibold text-lg neon-glow-box transition-all"
            >
              <span className="flex items-center gap-3">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3M7 7h10v10H7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Scan Now
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleTryDemo}
              className="px-8 py-4 rounded-2xl glass neon-border text-foreground font-semibold text-lg hover:bg-secondary/30 transition-all"
            >
              Try Demo
            </motion.button>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full"
        >
          {[
            { icon: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z", title: "AR Arrows", desc: "Follow glowing 3D arrows through real space" },
            { icon: "M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3", title: "QR Launch", desc: "Instant start — just scan the building code" },
            { icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", title: "Multi-Floor", desc: "Navigate stairs, lifts, across all floors" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="glass rounded-2xl p-6 hover:neon-border transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-primary">
                  <path d={f.icon} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
