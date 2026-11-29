import { cloneElement, useId } from "react";

/**
 * Hover/focus tooltip styled to match the dark footer surface.
 * The bubble appears above the trigger; `children` must be a single
 * focusable element so keyboard users can reveal it too.
 */
export const Tooltip = ({ content, children, className = "" }) => {
  const tooltipId = useId();

  return (
    <span className={`group/tooltip relative inline-flex ${className}`}>
      {cloneElement(children, { "aria-describedby": tooltipId })}

      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-4 w-56 max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-1 opacity-0 transition-all duration-300 group-hover/tooltip:visible group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-within/tooltip:visible group-focus-within/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100 sm:w-64"
      >
        <span className="relative block overflow-hidden rounded-xl border border-gray-700/50 bg-gray-800/95 p-4 text-left text-xs leading-relaxed text-gray-200 shadow-2xl backdrop-blur-xl">
          <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary-400 to-purple-400"></span>
          {content}
        </span>
        <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-700/50 bg-gray-800"></span>
      </span>
    </span>
  );
};
