import React from "react";
import { AlertCircle } from "lucide-react";

const ErrorMessage = ({ error, errors }) => {
  const errorList = Array.isArray(errors) ? errors.filter(Boolean) : [];

  if (!error && errorList.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      {error && (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#F87171]" strokeWidth={1.75} />
          <span>{error}</span>
        </div>
      )}
      {errorList.length > 0 && (
        <div className="rounded-lg border border-[#F87171]/25 bg-[#F87171]/10 p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#FCA5A5]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#F87171]" strokeWidth={1.75} />
            <span>Помилки заповнення форми</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#FCA5A5]/90">
            {errorList.map((msg, index) => (
              <li key={index}>{msg}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ErrorMessage;
