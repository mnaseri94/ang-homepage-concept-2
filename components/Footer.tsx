import { Instagram, Linkedin } from "lucide-react";
import { navigation } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/60">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <span className="font-head font-bold text-xl text-paper block mb-2">
            ANG
          </span>
          <p className="text-sm max-w-xs">
            Decorative panel solutions for cabinetry, interiors and
            commercial joinery.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm hover:text-paper transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-3">
          <a href="#" aria-label="ANG on LinkedIn (link to be confirmed)" className="p-2 border border-paper/20 hover:border-paper/60 transition-colors">
            <Linkedin size={16} />
          </a>
          <a href="#" aria-label="ANG on Instagram (link to be confirmed)" className="p-2 border border-paper/20 hover:border-paper/60 transition-colors">
            <Instagram size={16} />
          </a>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="max-w-content mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs">
          <span>&copy; {new Date().getFullYear()} ANG. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-paper/90">Privacy Policy</a>
            <a href="#" className="hover:text-paper/90">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
