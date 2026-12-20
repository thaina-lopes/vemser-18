import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof NextLink>;

export default function Link({ children, ...props }: LinkProps) {
  return (
    <NextLink {...props}>
      {children}
    </NextLink>
  );
}