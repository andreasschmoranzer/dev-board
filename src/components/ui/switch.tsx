import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";
import { Moon, Sun } from "lucide-react";

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "2xl" | "xl" | "lg" | "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-[size=default]:h-[16.6px] data-[size=default]:w-[28px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] data-[size=lg]:h-[19.2px] data-[size=lg]:w-[32px] data-[size=xl]:h-[21.8px] data-[size=xl]:w-[36px] data-[size=2xl]:h-[24.4px] data-[size=2xl]:w-[40px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none flex items-center justify-center rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-3 group-data-[size=lg]/switch:size-4 group-data-[size=xl]/switch:size-4.5 group-data-[size=2xl]/switch:size-5 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=lg]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=xl]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=2xl]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 group-data-[size=lg]/switch:data-unchecked:translate-x-0 group-data-[size=xl]/switch:data-unchecked:translate-x-0 group-data-[size=2xl]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
      >
        <Sun
          aria-hidden="true"
          className="group-data-[size=xl]/switch:size-2.5 group-data-[size=2xl]/switch:size-3 text-foreground group-data-[checked]/switch:hidden"
        />
        <Moon
          aria-hidden="true"
          className="hidden group-data-[size=xl]/switch:size-2.5 group-data-[size=2xl]/switch:size-3 text-foreground group-data-[checked]/switch:block"
        />
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
