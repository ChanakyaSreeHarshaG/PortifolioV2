"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type WipeDirection = "left" | "right";

interface WipeOptions {
  direction?: WipeDirection;
  color?: string;
}

interface RouteTransitionContextValue {
  navigateWithWipe: (href: string, options?: WipeOptions) => void;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  navigateWithWipe: () => {},
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

const WIPE_DURATION = 340;
const WIPE_EASING = "cubic-bezier(.72, 0, .25, 1)";

export function RouteTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const veilRef = useRef<HTMLDivElement>(null);
  const activeAnimRef = useRef<Animation | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<{
    targetPath: string;
    direction: WipeDirection;
  } | null>(null);
  const [phase, setPhase] = useState<"idle" | "covering" | "revealing">("idle");

  const clearTimersAndAnim = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (activeAnimRef.current) {
      activeAnimRef.current.cancel();
      activeAnimRef.current = null;
    }
    const veil = veilRef.current;
    if (veil) {
      veil.style.visibility = "hidden";
      veil.style.clipPath = "inset(0 100% 0 0)";
    }
    pendingRef.current = null;
    setPhase("idle");
  }, []);

  const focusDestinationHeading = useCallback(() => {
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("main h1, #main-content h1");
      if (heading) {
        if (!heading.hasAttribute("tabindex")) {
          heading.setAttribute("tabindex", "-1");
        }
        heading.focus({ preventScroll: true });
      }
    });
  }, []);

  const playReveal = useCallback(
    (direction: WipeDirection) => {
      const veil = veilRef.current;
      if (!veil || typeof veil.animate !== "function") {
        clearTimersAndAnim();
        focusDestinationHeading();
        return;
      }

      if (activeAnimRef.current) {
        activeAnimRef.current.cancel();
      }
      setPhase("revealing");
      const outClip =
        direction === "left" ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";

      const anim = veil.animate(
        [{ clipPath: "inset(0 0 0 0)" }, { clipPath: outClip }],
        { duration: WIPE_DURATION, easing: WIPE_EASING, fill: "forwards" }
      );
      activeAnimRef.current = anim;

      anim.onfinish = () => {
        clearTimersAndAnim();
        focusDestinationHeading();
      };
      anim.oncancel = () => {
        if (veilRef.current) {
          veilRef.current.style.visibility = "hidden";
        }
      };
    },
    [clearTimersAndAnim, focusDestinationHeading]
  );

  // Trigger reveal once the real Next.js destination route commits
  useEffect(() => {
    const pending = pendingRef.current;
    if (!pending) return;

    const normalizedCurrent = pathname.replace(/\/$/, "") || "/";
    const normalizedTarget = pending.targetPath.replace(/\/$/, "") || "/";

    if (normalizedCurrent === normalizedTarget) {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      playReveal(pending.direction);
    }
  }, [pathname, playReveal]);

  // Safety cleanup on unmount, visibility change, or reduced-motion change
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      if (motionQuery.matches) clearTimersAndAnim();
    };
    const onPopState = () => {
      clearTimersAndAnim();
    };

    motionQuery.addEventListener("change", onMotionChange);
    window.addEventListener("popstate", onPopState);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("popstate", onPopState);
      clearTimersAndAnim();
    };
  }, [clearTimersAndAnim]);

  const navigateWithWipe = useCallback(
    (href: string, options?: WipeOptions) => {
      const targetPath = href.split("#")[0].split("?")[0] || "/";
      const currentPath = pathname.replace(/\/$/, "") || "/";
      const normTarget = targetPath.replace(/\/$/, "") || "/";

      // Same page or reduced motion: let native navigation handle directly
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (normTarget === currentPath || reduced) {
        router.push(href);
        return;
      }

      const direction: WipeDirection =
        options?.direction ?? (normTarget.startsWith("/ventures") ? "right" : "left");
      const color =
        options?.color ?? (normTarget.startsWith("/ventures") ? "#ac2431" : "#112932");

      const veil = veilRef.current;
      if (!veil || typeof veil.animate !== "function") {
        router.push(href);
        return;
      }

      // Cancel any in-flight transition cleanly so rapid clicks never stick
      clearTimersAndAnim();

      pendingRef.current = { targetPath: normTarget, direction };
      setPhase("covering");

      const startClip =
        direction === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

      veil.style.backgroundColor = color;
      veil.style.visibility = "visible";

      const anim = veil.animate(
        [{ clipPath: startClip }, { clipPath: "inset(0 0 0 0)" }],
        { duration: WIPE_DURATION, easing: WIPE_EASING, fill: "forwards" }
      );
      activeAnimRef.current = anim;

      anim.onfinish = () => {
        router.push(href);
        // Never leave a blocking overlay if route takes unusually long
        fallbackTimerRef.current = setTimeout(() => {
          if (pendingRef.current) {
            playReveal(pendingRef.current.direction);
          }
        }, 1200);
      };
    },
    [clearTimersAndAnim, pathname, playReveal, router]
  );

  return (
    <RouteTransitionContext.Provider value={{ navigateWithWipe }}>
      {children}
      {/* Directional wipe curtain strictly beneath persistent header (z-50) */}
      <div
        ref={veilRef}
        aria-hidden="true"
        data-transition-phase={phase}
        className="pointer-events-none fixed inset-0 z-40"
        style={{ visibility: "hidden", clipPath: "inset(0 100% 0 0)" }}
      />
    </RouteTransitionContext.Provider>
  );
}
