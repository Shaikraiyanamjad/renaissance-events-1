import { Phone, Mail, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container-narrow">
        <div className="flex flex-col sm:flex-row items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-6">
            <a 
              href="tel:+12125618955" 
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Phone className="w-4 h-4" />
              <span className="font-body">+1 (212) 561-8955</span>
            </a>
            <a 
              href="mailto:info@renaissanceevents.com" 
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              <span className="font-body hidden md:inline">info@renaissanceevents.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <a href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:opacity-80 transition-opacity">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:opacity-80 transition-opacity">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
