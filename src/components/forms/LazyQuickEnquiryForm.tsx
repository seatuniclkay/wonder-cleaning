"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The form pulls in react-hook-form and zod, which are heavy for a section at the bottom of the
// page. Load them only when the visitor scrolls close, so they stay out of the initial page load.
const QuickEnquiryForm = dynamic(
  () => import("./QuickEnquiryForm").then((mod) => mod.QuickEnquiryForm),
  { ssr: false, loading: () => <FormPlaceholder /> },
);

/** Reserves roughly the form's height so nothing jumps when it loads. */
function FormPlaceholder() {
  return <div aria-hidden className="min-h-[41rem] sm:min-h-[31rem]" />;
}

export function LazyQuickEnquiryForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{show ? <QuickEnquiryForm /> : <FormPlaceholder />}</div>;
}
