import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  /** Small section number shown before the eyebrow, e.g. "01". */
  number?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

/**
 * Heading that introduces each major section. The whole block fades in
 * once, rather than every line animating on its own.
 */
export const SectionHeading = ({
  eyebrow,
  number,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) => {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "flex flex-col gap-4",
        isCentered ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {number && <span className="font-mono text-sand">{number}</span>}
          <span className="h-px w-6 bg-white/20" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl font-display text-3xl font-bold text-gradient sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="max-w-xl text-muted-foreground">{description}</p>}
    </motion.div>
  );
};
