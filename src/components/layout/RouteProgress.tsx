"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function RouteProgressInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(false);

  const key = `${pathname}?${searchParams.toString()}`;

  useEffect(() => {
    setActive(true);
    const timer = setTimeout(() => setActive(false), 550);
    return () => clearTimeout(timer);
  }, [key]);

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`h-full bg-linear-to-r from-[#7a5ae0] via-fuchsia-500 to-violet-400 shadow-[0_0_10px_rgba(109,79,194,0.7)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? "w-full opacity-100" : "w-0 opacity-0"
        }`}
      />
    </div>
  );
}

export function RouteProgress() {
  return (
    <Suspense fallback={null}>
      <RouteProgressInner />
    </Suspense>
  );
}
