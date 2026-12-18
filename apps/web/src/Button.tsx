import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
const variants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium focus-visible:ring-2 disabled:pointer-events-none",
  {
    variants: { variant: { default: "primary", outline: "border px-4 py-2" } },
    defaultVariants: { variant: "default" },
  },
);
export function Button({
  asChild = false,
  variant,
  className,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof variants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={variants({ variant, className })}
      {...props}
    />
  );
}
