import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-cars24-blue-dark text-white border-t border-cars24-border/50">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-cars24-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">C</span>
              </div>
              <span className="font-black text-xl text-white tracking-tight">
                CARS24
              </span>
            </div>
            <p className="text-cars24-text-muted text-sm mb-6 max-w-sm">
              India's most trusted platform for buying and selling pre-owned
              cars. Transparent pricing, verified listings, and a seamless
              car-buying experience.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-muted"
              >
                <span className="text-cars24-blue">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-muted"
              >
                <span className="text-cars24-blue">t</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-muted"
              >
                <span className="text-cars24-blue">in</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-muted"
              >
                <span className="text-cars24-blue">y</span>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-tighter uppercase">Company</h4>
            <ul className="space-y-3 text-sm text-cars24-text-muted">
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Press</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* For Buyers */}
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-tighter uppercase">For Buyers</h4>
            <ul className="space-y-3 text-sm text-cars24-text-muted">
              <li><Link href="/buy" className="hover:text-cars24-orange transition-colors">Buy Used Cars</Link></li>
              <li><Link href="/smart-match" className="hover:text-cars24-orange transition-colors">Find my match</Link></li>
              <li><Link href="/car-check" className="hover:text-cars24-orange transition-colors">Car Check</Link></li>
              <li><Link href="/challan" className="hover:text-cars24-orange transition-colors">Challan Check</Link></li>
              <li><Link href="/loans" className="hover:text-cars24-orange transition-colors">Car Loans</Link></li>
              <li><Link href="/maintenance" className="hover:text-cars24-orange transition-colors">Maintenance</Link></li>
            </ul>
          </div>

          {/* For Sellers */}
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-tighter uppercase">For Sellers</h4>
            <ul className="space-y-3 text-sm text-cars24-text-muted">
              <li><Link href="/sell" className="hover:text-cars24-orange transition-colors">Sell Your Car</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Free Valuation</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Home Inspection</Link></li>
              <li><Link href="#" className="hover:text-cars24-orange transition-colors">Instant Payment</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cars24-border/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cars24-text-muted">
            <p>© 2026 Cars24. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
