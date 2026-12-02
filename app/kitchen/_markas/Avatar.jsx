"use client";

import { useState } from "react";
const base =
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full align-middle";
const image = "object-cover";
const fallback = "bg-primary-soft font-medium text-primary select-none";
const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
};
const cx = (...c) => c.filter(Boolean).join(" ");

/** Huruf pertama kata pertama dan terakhir, sama dengan versi Blade dan Vue. */
export function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked
    .map((word) => Array.from(word ?? "")[0] ?? "")
    .join("")
    .toUpperCase();
}
export function Avatar({
  name,
  src,
  alt,
  size = "md",
  className,
  onError,
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const label = alt ?? name;
  if (!src || failedSrc === src) {
    return (
      <span
        role={label ? "img" : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className={cx(base, fallback, sizes[size], className)}
      >
        {getInitials(name)}
      </span>
    );
  }
  const dimension = { sm: 32, md: 40, lg: 48 }[size];
  return (
    <img
      src={src}
      alt={label}
      width={dimension}
      height={dimension}
      className={cx(base, image, sizes[size], className)}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
      {...props}
    />
  );
}
