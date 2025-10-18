import { motion } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher = () => {
  const { theme, currentTheme, changeTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themePreview = {
    theme1: {
      colors: ['bg-pink-500', 'bg-purple-600'],
      name: 'Pink Purple'
    },
    theme2: {
      colors: ['bg-orange-500', 'bg-blue-600'],
      name: 'Orange Blue'
    },
    theme3: {
      colors: ['bg-cyan-500', 'bg-purple-600'],
      name: 'Cyan Purple'
    }
  };

  return (
    <div className="relative">
      {/* Theme Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`p-3 rounded-xl bg-gradient-to-br ${theme.primary} text-white shadow-lg ${theme.glow} hover:shadow-xl transition-all`}
      >
        <Palette className="w-5 h-5" />
      </motion.button>

      {/* Theme Selector Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -10 }}
          className={`absolute right-0 mt-2 w-64 ${theme.card} backdrop-blur-lg border ${theme.border} rounded-2xl p-4 shadow-2xl z-50`}
        >
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Choose Theme
          </h3>

          <div className="space-y-3">
            {Object.keys(themes).map((themeKey) => (
              <motion.button
                key={themeKey}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  changeTheme(themeKey);
                  setIsOpen(false);
                }}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  currentTheme === themeKey
                    ? `border-${themePreview[themeKey].colors[0].split('-')[1]}-500 bg-white/10`
                    : 'border-white/10 hover:border-white/30 bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Color Preview */}
                    <div className="flex gap-1">
                      {themePreview[themeKey].colors.map((color, idx) => (
                        <div
                          key={idx}
                          className={`w-6 h-6 rounded-lg ${color}`}
                        ></div>
                      ))}
                    </div>
                    <span className="text-white font-medium text-sm">
                      {themePreview[themeKey].name}
                    </span>
                  </div>
                  {currentTheme === themeKey && (
                    <Check className="w-5 h-5 text-green-400" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-gray-400 text-xs text-center">
              Theme will be saved automatically
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
