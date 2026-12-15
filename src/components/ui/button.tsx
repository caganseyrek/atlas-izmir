import { cn } from "cn";

export function Button({
  className,
  isIcon,
  ...props
}: React.HTMLAttributes<HTMLButtonElement> & { isIcon?: boolean }) {
  return (
    <button
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 truncate rounded-lg whitespace-nowrap transition-colors",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        isIcon ? "size-8 justify-center p-0" : "h-8 w-fit px-2.5",
        className,
      )}
      {...props}
    />
  );
}
