import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type OutlineButtonOwnProps<E extends ElementType> = {
  children: ReactNode;
  className?: string;
  as?: E;
};

type OutlineButtonProps<E extends ElementType> = OutlineButtonOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof OutlineButtonOwnProps<E>>;

export default function OutlineButton<E extends ElementType = "button">({
  children,
  className = "",
  as,
  ...props
}: OutlineButtonProps<E>) {
  const Component = as || "button";
  return (
    <Component
      className={`inline-flex h-[44px] items-center justify-center rounded-[12px] border border-[#af8f5b] bg-transparent px-6 text-[16px] font-semibold text-[#af8f5b] transition active:opacity-80 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}