import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto py-12 px-4 xl:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xl">MA</span>
              </div> */}
              <span className="text-lg font-bold">Publisher X</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Connecting law firms with high-quality motor vehicle accident cases across the United States.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                About Us
              </Link>
              <Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                Services
              </Link>
              <Link to="/blog" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                Blog
              </Link>
              <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                Contact Us
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <div className="flex flex-col gap-2">
              <p className="text-primary-foreground/80 text-sm">Lead Generation</p>
              <p className="text-primary-foreground/80 text-sm">Campaign Management</p>
              <p className="text-primary-foreground/80 text-sm">Quality Assurance</p>
              <p className="text-primary-foreground/80 text-sm">Case Screening</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <span>info@motoraccidentleadpro.com</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <span>1-800-PUB-X</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span>30 N Gould St Ste R, Sheridan, WY 82801</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/60 text-sm">
            {currentYear} PUBLISHER X
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
