import React from "react";
import { Loader2 } from "lucide-react";

const Loader = ({ message = "Завантаження даних із сервера..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#242424] bg-[#171717] px-6 py-14 text-center">
      <Loader2 className="h-6 w-6 animate-spin text-[#3ECF8E]" strokeWidth={1.75} />
      <p className="text-sm text-[#A0A0A0]">{message}</p>
    </div>
  );
};

export default Loader;
