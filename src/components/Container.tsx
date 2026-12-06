import type { ReactNode } from "react";

type ContainerSize = "wide" | "prose" | "narrow";

const SIZE_MAP: Record<ContainerSize, string> = {
  wide: "max-w-[1400px]",
  prose: "max-w-[1280px]",
  narrow: "max-w-[1024px]",
};

export function Container({
  size = "wide",
  className = "",
  children,
}: {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full px-6 md:px-16 ${SIZE_MAP[size]} ${className}`.trim()}>
      {children}
    </div>
  );
}
