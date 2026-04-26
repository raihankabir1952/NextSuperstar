import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type PrimaryButtonOwnProps<E extends ElementType> = {
  children: ReactNode;
  className?: string;
  as?: E;
};

type PrimaryButtonProps<E extends ElementType> = PrimaryButtonOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof PrimaryButtonOwnProps<E>>;

export default function PrimaryButton<E extends ElementType = "button">({
  children,
  className = "",
  as,
  ...props
}: PrimaryButtonProps<E>) {
  const Component = as || "button";
  return (
    <Component
      className={`inline-flex h-[48px] items-center justify-center rounded-[12px] bg-[#af8f5b] px-6 text-[16px] font-semibold text-white transition active:opacity-90 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
