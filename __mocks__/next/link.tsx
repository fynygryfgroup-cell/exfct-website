import React from 'react';

export default function Link({ children, href, ...props }: React.PropsWithChildren<{ href: string }>) {
  return <a href={href} {...props}>{children}</a>;
}
