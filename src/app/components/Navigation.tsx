import { motion } from "motion/react";
import { Search, Menu, MessageCircle, User, Hammer } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface NavigationProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  unreadMessages: number;
}

export function Navigation({ onNavigate, currentPage, unreadMessages }: NavigationProps) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Hammer className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-semibold text-xl text-primary">machrou3i</span>
          </motion.button>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher un artisan ou service..."
                className="pl-10 bg-input-background"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant={currentPage === "home" ? "default" : "ghost"}
              onClick={() => onNavigate("home")}
            >
              Découvrir
            </Button>
            <Button
              variant={currentPage === "messages" ? "default" : "ghost"}
              onClick={() => onNavigate("messages")}
              className="relative"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Messages
              {unreadMessages > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs"
                >
                  {unreadMessages}
                </motion.span>
              )}
            </Button>
            <Button
              variant={currentPage === "profile" ? "default" : "ghost"}
              onClick={() => onNavigate("profile")}
            >
              <User className="w-5 h-5 mr-2" />
              Profil
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              className="pl-10 bg-input-background"
            />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
