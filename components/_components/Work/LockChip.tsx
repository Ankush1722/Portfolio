import clsx from "clsx";

type LockChipProps = {
  label?: string;
  className?: string;
};

const LockChip = ({ label = "Case Study", className }: LockChipProps) => (
  <span
    className={clsx(
      "inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-content-muted uppercase backdrop-blur-md",
      className,
    )}>
    <span aria-hidden className="size-1.5 rounded-full bg-accent" />
    {label}
  </span>
);

export default LockChip;
