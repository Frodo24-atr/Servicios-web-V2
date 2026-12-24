import React from 'react';
import { useRouter } from '../context/RouterContext';

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  preserveScroll?: boolean;
}

/**
 * Enlace HTML real (<a href>) con navegación SPA limpia:
 * - Mantiene clic medio, Ctrl/Cmd+clic, menú contextual y SEO rastreable.
 * - Evita recargas innecesarias en clics normales internos.
 */
export const AppLink: React.FC<AppLinkProps> = ({
  href,
  onClick,
  preserveScroll,
  target,
  children,
  ...rest
}) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const isExternal =
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:');

    if (
      isExternal ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    e.preventDefault();
    navigate(href, { preserveScroll });
  };

  return (
    <a href={href} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
