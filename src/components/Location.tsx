import { MapPin, Clock, Phone, Mail } from "lucide-react";
import Button from "./ui/Button";

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-[var(--foreground)] text-[var(--background)]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="space-y-12">
          <div>
            <h2 className="text-5xl font-black uppercase tracking-tighter italic mb-8">Find Us in Züri</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-[var(--accent)] shrink-0" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Address</h4>
                  <p className="text-lg opacity-80">Mühlebachstrasse 12, 8008 Zürich, Switzerland</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-[var(--accent)] shrink-0" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Hours</h4>
                  <p className="opacity-80">Mon – Fri: 07:00 – 18:00</p>
                  <p className="opacity-80">Sat – Sun: 08:00 – 17:00</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-[var(--accent)] shrink-0" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Call</h4>
                  <p className="opacity-80">+41 44 234 56 78</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 border border-[var(--background)]/20 rounded-none space-y-4">
            <h3 className="text-xl font-bold uppercase italic">Reserve the Roastery</h3>
            <p className="opacity-60 text-sm">Planning a workshop or private tasting? Our Enge location is available for private bookings.</p>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black w-full">Inquire Now</Button>
          </div>
        </div>

        <div className="h-[500px] w-full relative group grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.pexels.com/photos/2183027/pexels-photo-2183027.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
            alt="Espresso close up" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 border border-white/10 m-4" />
        </div>
      </div>
    </section>
  );
}
