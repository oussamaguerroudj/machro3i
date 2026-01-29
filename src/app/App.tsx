import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { FilterBar } from "./components/FilterBar";
import { ArtisanCard } from "./components/ArtisanCard";
import { ArtisanProfile } from "./components/ArtisanProfile";
import { MessagingPanel } from "./components/MessagingPanel";
import { mockArtisans, mockMessages, Artisan } from "./data/mockData";
import { motion, AnimatePresence } from "motion/react";

type Page = "home" | "messages" | "profile";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedArtisan, setSelectedArtisan] = useState<Artisan | null>(null);
  const [showMessages, setShowMessages] = useState(false);
  const [sortBy, setSortBy] = useState("distance");
  const [specialtyFilter, setSpecialtyFilter] = useState("Tous");

  // Filter and sort artisans
  let filteredArtisans = mockArtisans;

  // Apply specialty filter
  if (specialtyFilter !== "Tous") {
    filteredArtisans = filteredArtisans.filter(a => 
      a.specialty.includes(specialtyFilter)
    );
  }

  // Apply sorting
  const sortedArtisans = [...filteredArtisans].sort((a, b) => {
    switch (sortBy) {
      case "distance":
        return a.distance - b.distance;
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviewCount - a.reviewCount;
      case "price-low":
        return a.hourlyRate - b.hourlyRate;
      case "price-high":
        return b.hourlyRate - a.hourlyRate;
      default:
        return 0;
    }
  });

  const unreadMessages = mockMessages.filter(m => !m.isRead).length;

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page === "messages") {
      setShowMessages(false);
    }
  };

  const handleArtisanSelect = (artisan: Artisan) => {
    setSelectedArtisan(artisan);
  };

  const handleMessage = () => {
    setSelectedArtisan(null);
    setShowMessages(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        onNavigate={handleNavigate} 
        currentPage={currentPage}
        unreadMessages={unreadMessages}
      />

      <AnimatePresence mode="wait">
        {currentPage === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero />
            
            <FilterBar
              onSortChange={setSortBy}
              onSpecialtyFilter={setSpecialtyFilter}
              activeFilters={specialtyFilter !== "Tous" ? 1 : 0}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6"
              >
                <h2 className="text-2xl font-bold mb-2">
                  {filteredArtisans.length} artisan{filteredArtisans.length > 1 ? "s" : ""} disponible{filteredArtisans.length > 1 ? "s" : ""}
                </h2>
                <p className="text-muted-foreground">
                  Triés par {sortBy === "distance" ? "proximité" : sortBy === "rating" ? "note" : sortBy === "reviews" ? "nombre d'avis" : "prix"}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedArtisans.map((artisan, idx) => (
                  <ArtisanCard
                    key={artisan.id}
                    artisan={artisan}
                    onSelect={handleArtisanSelect}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === "messages" && (
          <motion.div
            key="messages"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MessagingPanel isFullPage onClose={() => setCurrentPage("home")} />
          </motion.div>
        )}

        {currentPage === "profile" && (
          <motion.div
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-4xl mx-auto px-4 py-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">👤</span>
                </div>
                <h2 className="text-2xl font-bold mb-2">Votre Profil</h2>
                <p className="text-muted-foreground mb-6">
                  Gérez vos informations et vos réservations
                </p>
                <div className="grid gap-4 text-left max-w-md mx-auto">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Nom</p>
                    <p className="font-medium">Utilisateur Demo</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">demo@machrou3i.com</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Localisation</p>
                    <p className="font-medium">Alger, Algérie</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Artisan Profile Modal */}
      <AnimatePresence>
        {selectedArtisan && (
          <ArtisanProfile
            artisan={selectedArtisan}
            onClose={() => setSelectedArtisan(null)}
            onMessage={handleMessage}
          />
        )}
      </AnimatePresence>

      {/* Messaging Panel Modal */}
      <AnimatePresence>
        {showMessages && !selectedArtisan && currentPage !== "messages" && (
          <MessagingPanel onClose={() => setShowMessages(false)} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4 text-primary">machrou3i</h3>
              <p className="text-sm text-muted-foreground">
                La plateforme qui connecte artisans et clients en Algérie.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Découvrir</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Artisans</li>
                <li>Services</li>
                <li>Produits</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Aide</li>
                <li>Contact</li>
                <li>CGU</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Artisans</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Devenir artisan</li>
                <li>Gérer mon profil</li>
                <li>Tarifs</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 machrou3i. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}