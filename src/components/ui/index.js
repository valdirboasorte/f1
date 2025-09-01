
import React from 'react';

// Card components
export function Card({ children, className = "" }) {
  return <div className={`bg-white rounded-2xl shadow-sm border p-0 ${className}`}>{children}</div>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

// Button component
export function Button({ children, className = "", variant = "primary", size = "md", onClick, disabled }) {
  const sizes = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-sm",
    lg: "px-4 py-2 text-base",
    icon: "p-2",
  };
  const variants = {
    primary: "bg-sky-600 text-white hover:bg-sky-700",
    outline: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-50",
    secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-md shadow-sm ${sizes[size] ?? sizes.md} ${variants[variant] ?? variants.primary} ${className}`}
    >
      {children}
    </button>
  );
}

// Input component
export function Input({ className = "", ...props }) {
  return <input {...props} className={`w-full rounded-md border border-slate-200 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-sky-200 ${className}`} />;
}

// Badge component
export function Badge({ children, variant = "default", className = "" }) {
  const base = "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium";
  const styles = {
    default: "bg-slate-100 text-slate-800",
    secondary: "bg-sky-100 text-sky-800",
    outline: "border border-slate-200 bg-white text-slate-700",
    destructive: "bg-rose-100 text-rose-800",
  };
  return <span className={`${base} ${styles[variant] ?? styles.default} ${className}`}>{children}</span>;
}

// Progress bar
export function Progress({ value = 0 }) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden shadow-inner">
      <div
        style={{ width: `${pct}%` }}
        className="h-3 bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-500 transition-all"
      />
    </div>
  );
}

// ScrollArea
export function ScrollArea({ children, className = "", style = {} }) {
  return (
    <div className={`overflow-y-auto ${className}`} style={{ scrollbarWidth: "thin", ...style }}>
      {children}
    </div>
  );
}

// Separator
export function Separator({ className = "" }) {
  return <hr className={"border-slate-200 my-2 " + className} />;
}

// Select components
const SelectContext = React.createContext({});

export function Select({ value, onValueChange, children }) {
  return <SelectContext.Provider value={{ value, onValueChange }}>{children}</SelectContext.Provider>;
}

export function SelectTrigger({ children, className = "" }) {
  return (
    <div className={`relative inline-flex items-center w-full rounded-md border bg-white px-3 py-2 text-sm shadow-sm focus-within:ring-2 focus-within:ring-sky-300 ${className}`}>
      {children}
    </div>
  );
}

export function SelectValue({ placeholder }) {
  const ctx = React.useContext(SelectContext);
  return <span className="text-sm text-slate-700">{ctx.value ?? <span className="text-slate-400">{placeholder}</span>}</span>;
}

export function SelectContent({ children, className = "" }) {
  return <div className={`mt-2 rounded-md border bg-white shadow-lg py-1 ${className}`}>{children}</div>;
}

export function SelectItem({ value, children }) {
  const ctx = React.useContext(SelectContext);
  return (
    <div
      onClick={() => ctx.onValueChange && ctx.onValueChange(value)}
      className="px-3 py-2 text-sm hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") ctx.onValueChange && ctx.onValueChange(value); }}
    >
      {children}
    </div>
  );
}

// Tooltip components
export function TooltipProvider({ children }) {
  return <>{children}</>;
}

export function Tooltip({ children }) {
  return <>{children}</>;
}

export function TooltipTrigger({ children, asChild }) {
  return <span>{children}</span>;
}

export function TooltipContent({ children }) {
  return <div className="bg-slate-800 text-white text-xs rounded px-2 py-1">{children}</div>;
}

// Tabs components
export function Tabs({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export function TabsList({ children, className = "flex gap-2" }) {
  return <div className={className}>{children}</div>;
}

export function TabsTrigger({ children, onClick, active = false }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-md text-sm ${active ? "bg-sky-600 text-white shadow" : "bg-white text-slate-700 border border-slate-100"}`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ children }) {
  return <div className="mt-3">{children}</div>;
}

// Info component
export function Info({ label, value }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl p-2 border shadow-sm">
      <div className="text-slate-500 text-xs">{label}</div>
      <div className="text-sm font-medium">{String(value ?? "—")}</div>
    </div>
  );
}
