import { motion } from "motion/react";
import { MapPin, Star, ChevronRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Artisan } from "../data/mockData";

interface ArtisanCardProps {
  artisan: Artisan;
  onSelect: (artisan: Artisan) => void;
  index: number;
}

export function ArtisanCard({ artisan, onSelect, index }: ArtisanCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden cursor-pointer group" onClick={() => onSelect(artisan)}>
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={artisan.portfolio[0]}
            alt={artisan.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-card/90 text-card-foreground border border-border backdrop-blur-sm">
              <MapPin className="w-3 h-3 mr-1" />
              {artisan.distance} km
            </Badge>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <img
                src={artisan.image}
                alt={artisan.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {artisan.name}
                </h3>
                <p className="text-sm text-muted-foreground">{artisan.specialty}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span className="font-medium">{artisan.rating}</span>
            <span className="text-sm text-muted-foreground">({artisan.reviewCount} avis)</span>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{artisan.bio}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {artisan.services.slice(0, 2).map((service, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {service}
              </Badge>
            ))}
            {artisan.services.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{artisan.services.length - 2}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">À partir de</p>
              <p className="font-semibold text-primary">{artisan.hourlyRate} DA/h</p>
            </div>
            <Button size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
              Voir profil
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
