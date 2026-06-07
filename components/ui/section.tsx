import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface layoutProps {
  children: ReactNode;
  className?: string;
}

interface sectionProps extends layoutProps {
  id: string;
}

const Section = ({ children, className, id }: sectionProps) => {
  return (
    <section id={id} className={cn("py-5 md:py-10", className)}>
      {children}
    </section>
  );
};

const Container = ({ children, className }: layoutProps) => {
  return (
    <div className={cn("w-full px-6 mx-auto md:w-7xl", className)}>
      {children}
    </div>
  );
};

export { Section, Container };
