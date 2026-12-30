import { Link } from "react-router-dom";
import { Linkedin, Instagram, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200 pt-12 pb-6">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center space-x-2" aria-label="SE TECH Home">
              <img
                src="/logo-128w.webp"
                srcSet="/logo-128w.webp 1x, /logo.webp 2x"
                alt="SE TECH Logo"
                width={102}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              SaaS product company building SETCONNEQ (AI omnichannel contact center) and SetCRM (banking &amp; compliance CRM with SetAI).
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.linkedin.com/company/se-tech-pvt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SE TECH on LinkedIn"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/setech._/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SE TECH on Instagram"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-white mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href="https://setconneq.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  SETCONNEQ Omnichannel <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li><Link to="/products/set-crm" className="hover:text-primary transition-colors">SetCRM Platform</Link></li>
              <li><Link to="/products/set-ai" className="hover:text-primary transition-colors">SetAI &amp; Voice AI</Link></li>
              <li><Link to="/solutions/banking-crm" className="hover:text-primary transition-colors">Banking &amp; AMC CRM</Link></li>
              <li><Link to="/compare/setcrm-vs-generic-crm" className="hover:text-primary transition-colors">SetCRM vs. Generic CRMs</Link></li>
              <li><Link to="/integrations" className="hover:text-primary transition-colors">Integrations</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-primary transition-colors">About SE TECH</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Book a Demo</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <a href="mailto:info@setech.pk" className="hover:text-white transition-colors">
                  info@setech.pk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <a href="tel:+923332413454" className="hover:text-white transition-colors">
                  +92 333 2413454
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>Pakistan &amp; UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} SE TECH (Pvt) Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
