"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type ProgressState = {
  isVisible: boolean;
  value: number;
};

const listeners = new Set<() => void>();
const initialState: ProgressState = {
  isVisible: false,
  value: 0,
};
let state: ProgressState = {
  ...initialState,
};
let progressTimer: number | undefined;
let hideTimer: number | undefined;

function emit() {
  listeners.forEach((listener) => listener());
}

function setProgress(nextState: Partial<ProgressState>) {
  state = { ...state, ...nextState };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

function getServerSnapshot() {
  return initialState;
}

function clearProgressTimers() {
  if (progressTimer) {
    window.clearInterval(progressTimer);
  }

  if (hideTimer) {
    window.clearTimeout(hideTimer);
  }
}

export function startProgress() {
  clearProgressTimers();
  setProgress({ isVisible: true, value: 8 });

  progressTimer = window.setInterval(() => {
    setProgress({
      value: Math.min(state.value + Math.random() * 12, 85),
    });
  }, 220);
}

export function completeProgress() {
  clearProgressTimers();
  setProgress({ isVisible: true, value: 100 });

  hideTimer = window.setTimeout(() => {
    setProgress({ isVisible: false, value: 0 });
  }, 250);
}

export function RouteProgressBar() {
  const progress = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    completeProgress();
  }, [pathname, searchParams]);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-50 h-1 w-full overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[#1A3263] shadow-[0_0_12px_#1A3263] transition-[width,opacity] duration-300 ease-out"
        style={{
          width: `${progress.value}%`,
          opacity: progress.isVisible ? 1 : 0,
        }}
      />
    </div>
  );
}

export function ProgressLink({
  href,
  onClick,
  ...props
}: LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        ) {
          return;
        }

        startProgress();

        const hrefValue = typeof href === "string" ? href : href.pathname;
        if (hrefValue?.startsWith("#")) {
          window.setTimeout(completeProgress, 350);
        }
      }}
      {...props}
    />
  );
}
