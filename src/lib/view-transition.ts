type ViewTransition = {
  finished: Promise<void>;
  ready: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
};

declare global {
  interface Document {
    startViewTransition?: (callback: () => void | Promise<void>) => ViewTransition;
  }

  interface CSSStyleDeclaration {
    viewTransitionName: string;
  }
}

export function setTransitionName(el: HTMLElement | null, name: string) {
  if (el) el.style.viewTransitionName = name;
}

export function supportsViewTransition() {
  return (
    typeof document !== "undefined" &&
    typeof document.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function startViewTransition(
  update: () => void,
  options?: { type?: string; onFinish?: () => void }
) {
  if (!supportsViewTransition()) {
    update();
    options?.onFinish?.();
    return;
  }

  const root = document.documentElement;
  if (options?.type) root.dataset.vt = options.type;

  const transition = document.startViewTransition!(update);

  transition.finished
    .catch(() => undefined)
    .finally(() => {
      if (options?.type) delete root.dataset.vt;
      options?.onFinish?.();
    });
}
