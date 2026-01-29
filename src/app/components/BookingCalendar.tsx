import { motion } from "motion/react";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface BookingCalendarProps {
  availability: {
    date: string;
    slots: string[];
  }[];
}

export function BookingCalendar({ availability }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleBooking = () => {
    if (selectedDate && selectedSlot) {
      alert(`Réservation confirmée pour le ${new Date(selectedDate).toLocaleDateString('fr-FR')} à ${selectedSlot}`);
      setSelectedDate(null);
      setSelectedSlot(null);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Sélectionner une date et un créneau</h3>
        </div>

        <div className="space-y-4">
          {/* Date Selection */}
          <div>
            <p className="text-sm text-muted-foreground mb-3">Dates disponibles</p>
            <div className="flex gap-2 flex-wrap">
              {availability.map((day, idx) => (
                <motion.div key={idx} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant={selectedDate === day.date ? "default" : "outline"}
                    onClick={() => {
                      setSelectedDate(day.date);
                      setSelectedSlot(null);
                    }}
                    className="flex flex-col h-auto py-3 px-4"
                  >
                    <span className="text-xs opacity-80">
                      {new Date(day.date).toLocaleDateString('fr-FR', { weekday: 'short' })}
                    </span>
                    <span className="font-semibold">
                      {new Date(day.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </span>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {day.slots.length} créneaux
                    </Badge>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Time Slot Selection */}
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Créneaux horaires
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {availability
                  .find((day) => day.date === selectedDate)
                  ?.slots.map((slot, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Button
                        variant={selectedSlot === slot ? "default" : "outline"}
                        onClick={() => setSelectedSlot(slot)}
                        className="w-full"
                      >
                        {slot}
                      </Button>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          )}

          {/* Confirm Button */}
          {selectedDate && selectedSlot && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-4 border-t border-border"
            >
              <Button onClick={handleBooking} className="w-full" size="lg">
                Confirmer la réservation
              </Button>
            </motion.div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
