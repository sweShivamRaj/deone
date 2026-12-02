import type { ComponentProps } from 'react';
export function Link({
  href,
  onClick,
  ...props
}: ComponentProps<'a'> & { href: string }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        if (location.pathname !== href) {
          history.pushState(null, '', href);
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      }}
    />
  );
}
