import { motion } from "motion/react";
import { MapPin, Star, Calendar, MessageCircle, ShoppingBag, Phone, Mail, X, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Artisan } from "../data/mockData";
import { useState } from "react";
import { BookingCalendar } from "./BookingCalendar";

interface ArtisanProfileProps {
  artisan: Artisan;
  onClose: () => void;
  onMessage: () => void;
}

export function ArtisanProfile({ artisan, onClose, onMessage }: ArtisanProfileProps) {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="min-h-screen py-8 px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto">
          <Card>
            {/* Header with Hero Image */}
            <div className="relative h-80 overflow-hidden rounded-t-xl">
              <img
                src={artisan.portfolio[0]}
                alt={artisan.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm hover:bg-card"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </Button>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white/20"
                  />
                  <div>
                    <h1 className="text-3xl font-bold mb-1">{artisan.name}</h1>
                    <p className="text-white/90">{artisan.specialty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-secondary text-secondary" />
                    <span className="font-semibold">{artisan.rating}</span>
                    <span className="text-white/80">({artisan.reviewCount} avis)</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/80">
                    <MapPin className="w-4 h-4" />
                    <span>{artisan.location} • {artisan.distance} km</span>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-6">
              {/* Action Buttons */}
              <div className="flex gap-3 mb-6">
                <Button className="flex-1" onClick={() => setShowBooking(!showBooking)}>
                  <Calendar className="w-5 h-5 mr-2" />
                  Réserver
                </Button>
                <Button variant="outline" className="flex-1" onClick={onMessage}>
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Message
                </Button>
                <Button variant="outline" size="icon">
                  <Phone className="w-5 h-5" />
                </Button>
              </div>

              {/* Booking Calendar */}
              {showBooking && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mb-6 overflow-hidden"
                >
                  <BookingCalendar availability={artisan.availability} />
                </motion.div>
              )}

              {/* Tabs */}
              <Tabs defaultValue="about" className="w-full">
                <TabsList className="w-full grid grid-cols-4 mb-6">
                  <TabsTrigger value="about">À propos</TabsTrigger>
                  <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                  <TabsTrigger value="products">Produits</TabsTrigger>
                  <TabsTrigger value="reviews">Avis</TabsTrigger>
                </TabsList>

                <TabsContent value="about" className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Bio</h3>
                    <p className="text-muted-foreground">{artisan.bio}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Services</h3>
                    <div className="flex flex-wrap gap-2">
                      {artisan.services.map((service, idx) => (
                        <Badge key={idx} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Tarif horaire</h3>
                    <p className="text-2xl font-bold text-primary">{artisan.hourlyRate} DA/h</p>
                  </div>
                </TabsContent>

                <TabsContent value="portfolio">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {artisan.portfolio.map((image, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
                      >
                        <img
                          src={image}
                          alt={`Portfolio ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="products">
                  {artisan.products.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {artisan.products.map((product) => (
                        <Card key={product.id}>
                          <CardContent className="p-4">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-48 object-cover rounded-lg mb-3"
                            />
                            <h4 className="font-semibold mb-1">{product.name}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                            <div className="flex items-center justify-between">
                              <p className="text-xl font-bold text-primary">{product.price} DA</p>
                              <Button size="sm">
                                <ShoppingBag className="w-4 h-4 mr-2" />
                                Acheter
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Aucun produit disponible pour le moment</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="reviews">
                  <div className="space-y-4">
                    {artisan.reviews.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold">{review.author}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(review.date).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`w-4 h-4 ${
                                    idx < review.rating
                                      ? "fill-secondary text-secondary"
                                      : "text-muted"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-muted-foreground">{review.comment}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </motion.div>
  );
}
