export default function Footer() {
  return (
    <footer className="bg-card border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/5 mb-12">
          <div className="md:col-span-2">
            <div className="font-display text-4xl tracking-widest mb-6 text-white">
              BURGER <span className="text-secondary">HUB</span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              Premium Halal smash burgers. Unapologetic flavor, raw energy.
            </p>
            <div className="inline-block bg-secondary text-black px-4 py-2 text-xs tracking-widest uppercase font-bold">
              100% Halal
            </div>
          </div>
          <div>
            <h4 className="text-secondary font-bold tracking-widest uppercase text-sm mb-6">
              Hours
            </h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li>Mon – Thu: 12PM – 11PM</li>
              <li>Fri – Sat: 12PM – 1AM</li>
              <li>Sun: 12PM – 10PM</li>
            </ul>
          </div>
          <div>
            <h4 className="text-secondary font-bold tracking-widest uppercase text-sm mb-6">
              Follow Us
            </h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  TikTok
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground uppercase tracking-widest">
          <p>
            &copy; {new Date().getFullYear()} Burger Hub. All Rights Reserved.
          </p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
