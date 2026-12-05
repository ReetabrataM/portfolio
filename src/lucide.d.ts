declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react';
  export type LucideProps = SVGProps<SVGSVGElement> & {
    size?: string | number;
    strokeWidth?: string | number;
  };
  export const ArrowDown: ComponentType<LucideProps>;
  export const ArrowUp: ComponentType<LucideProps>;
  export const ArrowUpRight: ComponentType<LucideProps>;
  export const Award: ComponentType<LucideProps>;
  export const BookOpen: ComponentType<LucideProps>;
  export const Check: ComponentType<LucideProps>;
  export const ChevronRight: ComponentType<LucideProps>;
  export const Code2: ComponentType<LucideProps>;
  export const Copy: ComponentType<LucideProps>;
  export const Cpu: ComponentType<LucideProps>;
  export const Github: ComponentType<LucideProps>;
  export const Globe: ComponentType<LucideProps>;
  export const Layers: ComponentType<LucideProps>;
  export const Mail: ComponentType<LucideProps>;
  export const Menu: ComponentType<LucideProps>;
  export const Send: ComponentType<LucideProps>;
  export const Sparkles: ComponentType<LucideProps>;
  export const Trophy: ComponentType<LucideProps>;
  export const X: ComponentType<LucideProps>;
}
