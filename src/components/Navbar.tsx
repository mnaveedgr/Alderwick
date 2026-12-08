import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {PageId} from '../types/breeder';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
}

const NAV_ITEMS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'puppies', label: 'Puppies'},
  {id: 'about', label: 'About Us'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({activePage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId, scrollTargetId?: string) => {
    setMobileOpen(false);
    onNavigate(page, scrollTargetId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-2xl md:text-[26px] font-medium tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 hover:text-[#1B4332] transition-colors duration-150"
        >
          Alderwick
        </button>

        {/* Zone 2: 4 single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#1C1917] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#1B4332]'
                    : 'hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('puppies', 'puppy-application')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Apply for a Puppy
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E5E0D8] text-[#1C1917] hover:bg-[#F2EDE4] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E0D8] bg-[#FAF8F4] px-6 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`block w-full text-left py-3 px-2 text-base font-medium rounded-md transition-colors ${
                  isActive
                    ? 'text-[#1B4332] bg-[#F2EDE4]'
                    : 'text-[#44403C] hover:bg-[#F2EDE4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleSelect('puppies', 'puppy-application')}
              className="w-full py-3 px-4 text-sm font-medium text-[#FAF8F4] bg-[#1B4332] rounded-md hover:bg-[#143326] transition-colors"
            >
              Apply for a Puppy
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
