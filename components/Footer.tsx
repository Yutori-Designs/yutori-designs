import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8.5 21l2.2-8.5" />
      <path d="M10.1 14.5c.8 1.4 2 2.1 3.6 2.1 3.3 0 5.3-2.9 5.3-6.2 0-3.8-2.8-6.4-6.7-6.4-4.3 0-7 3-7 6.7 0 1.7.7 3.3 2.1 4" />
      <path d="M10.7 11.9c0-1.8.8-3.2 2.2-3.2 1.1 0 1.7.8 1.7 1.9 0 1.5-.8 4-2.2 4-1 0-1.7-1.1-1.7-2.7" />
    </svg>
  );
}


function FacebookIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 7s-.3-2-1.2-2.8c-1.1-1.2-2.4-1.2-3-1.3C16.6 2.8 12 2.8 12 2.8s-4.6 0-6.8.2c-.6.1-1.9.1-3 1.3C1.3 5 1 7 1 7S.7 9.1.7 11.3v2c0 2.1.3 4.2.3 4.2s.3 2 1.2 2.8c1.1 1.2 2.6 1.1 3.3 1.2C7.6 21.7 12 21.7 12 21.7s4.6 0 6.8-.3c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.8 1.2-2.8s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zM9.7 15.5V8.4l8.1 3.6-8.1 3.5z" />
    </svg>
  );
}


export default function Footer() {
  return (
    <footer className="bg-ink-900 text-paper">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <img
            src="/images/brand/logo-white.png"
            alt="Yutori Designs"
            className="h-25 w-64"
          />
          <p className="mt-4 text-stone-300 text-[15px] leading-relaxed max-w-sm">
            Interior design and turnkey execution rooted in coastal Karnataka —
            serving Mangalore, Udupi, and beyond.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="https://www.instagram.com/yutoridesignsin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-paper/20 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.facebook.com/people/Yutori-Designs/61579105091629/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-paper/20 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors"
            >
              <FacebookIcon />
            </a>

            <a
              href="https://pin.it/2SkXbBBiq"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="w-10 h-10 rounded-full border border-paper/20 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors"
            >
              <PinterestIcon />
            </a>
            <a
              href="https://www.youtube.com/@yutoridesigns"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full border border-paper/20 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors"
            >
              <YoutubeIcon />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Quick links</h4>
          <ul className="space-y-2.5 text-stone-300 text-[15px]">
            <li><Link href="/our-projects" className="hover:text-brand-300 transition-colors">Our Projects</Link></li>
            <li><Link href="/service/commercial" className="hover:text-brand-300 transition-colors">Services</Link></li>
            <li><Link href="/overview" className="hover:text-brand-300 transition-colors">About Us</Link></li>
            <li><Link href="/contact-us" className="hover:text-brand-300 transition-colors">Contact Us</Link></li>
            <li><Link href="/faqs" className="hover:text-brand-300 transition-colors">FAQs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-stone-300 text-[15px]">
            <li className="flex gap-2.5">
              <MapPin size={18} className="text-brand-300 shrink-0 mt-0.5" />
              <span>1st Floor, Silver Bell, Kinnimulki, Udupi, Karnataka - 576101</span>
            </li>
            <li className="flex gap-2.5">
              <MapPin size={18} className="text-brand-300 shrink-0 mt-0.5" />
              <span>Yutori Designs, Vruddhi Enclave, Konchady, Derebail, Mangalore - 575008</span>
            </li>
            <li className="flex gap-2.5">
              <Mail size={18} className="text-brand-300 shrink-0" />
              <a href="mailto:info@yutoridesigns.in" className="hover:text-brand-300 transition-colors">
                info@yutoridesigns.in
              </a>
            </li>
            <li className="flex gap-2.5">
              <Phone size={18} className="text-brand-300 shrink-0" />
              <a href="tel:+916360732460" className="hover:text-brand-300 transition-colors">
                +91 6360732460
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-stone-300">
          <p>© Yutori Designs {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms-conditions" className="hover:text-brand-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-brand-300 transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
