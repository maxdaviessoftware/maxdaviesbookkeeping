import { Button } from "@/components/ui/button";
import CurrencySwitch from "@/components/CurrencySwitch";
import { Phone, Mail } from "lucide-react";
import { openCalendlyBooking } from "@/lib/booking";

const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <img 
              src="/media/dac11671-764f-4512-a8d8-ae369ae3cbfb.png" 
              alt="Max Davies" 
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-sm sm:text-lg md:text-xl font-bold text-foreground leading-tight">Max Davies Bookkeeping</h1>
              <p className="text-xs text-text-light hidden sm:block">Professional Bookkeeping Services</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => document.getElementById('software')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground hover:text-primary transition-colors"
            >
              Our Software
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground hover:text-primary transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-4 text-sm text-text-light">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+447419359051" className="hover:text-primary transition-colors">+44 7419 359051</a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:maxdaviesbookkeeping@gmail.com?subject=Max Davies Bookkeeping" className="hover:text-primary transition-colors">maxdaviesbookkeeping@gmail.com</a>
              </div>
            </div>
            <Button variant="hero" onClick={openCalendlyBooking}>Book Meeting</Button>
          </div>
        </div>
        <div className="mt-3 flex justify-end">
          <CurrencySwitch />
        </div>
      </div>
    </header>
  );
};

export default Header;