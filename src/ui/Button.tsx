import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import './Button.css';

type Variant = 'primary' | 'sun' | 'ghost';

interface BaseProps {
  variant?: Variant;
  size?: 'md' | 'lg';
  children: ReactNode;
}

type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: LinkProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children, ...rest } = props;
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
