import type { ComponentProps } from "react";

const baseClassName =
  "mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 lg:px-10";

export type ContainerProps = ComponentProps<"div">;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={className ? `${baseClassName} ${className}` : baseClassName}
      {...props}
    />
  );
}
