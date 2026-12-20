import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-[#242424] bg-[#121212]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#FAFAFA]">Фотоапарати</p>
            <p className="mt-1 text-xs text-[#6E6E6E]">
              &copy; 2026 Всі права захищено. Студент: Маркіян Пирч, Варіант: 10.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A0A0A0]">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#6E6E6E]" strokeWidth={1.75} />
              info@cameras-store.ua
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Phone className="h-3.5 w-3.5 text-[#6E6E6E]" strokeWidth={1.75} />
              +380 44 123 4567
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#6E6E6E]" strokeWidth={1.75} />
              м. Львів, вул. Університетська, 1
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
