import { motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface FilterBarProps {
  onSortChange: (value: string) => void;
  onSpecialtyFilter: (value: string) => void;
  activeFilters: number;
}

export function FilterBar({ onSortChange, onSpecialtyFilter, activeFilters }: FilterBarProps) {
  const specialties = [
    "Tous",
    "Menuisier",
    "Potière",
    "Forgeron",
    "Tisserande",
    "Maroquinier",
    "Bijoutière"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border-b border-border sticky top-16 z-40 backdrop-blur-md bg-card/95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Specialty Filters */}
          <div className="flex gap-2 flex-wrap">
            {specialties.map((specialty, idx) => (
              <motion.div
                key={specialty}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSpecialtyFilter(specialty)}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {specialty}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Sort and Filter Controls */}
          <div className="flex items-center gap-3">
            <Select onValueChange={onSortChange} defaultValue="distance">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Plus proche</SelectItem>
                <SelectItem value="rating">Mieux noté</SelectItem>
                <SelectItem value="reviews">Plus d'avis</SelectItem>
                <SelectItem value="price-low">Prix croissant</SelectItem>
                <SelectItem value="price-high">Prix décroissant</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" className="relative">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filtres
              {activeFilters > 0 && (
                <Badge className="ml-2 px-1.5 py-0.5 text-xs">
                  {activeFilters}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
