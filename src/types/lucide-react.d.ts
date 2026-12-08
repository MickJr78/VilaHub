declare module 'lucide-react' {
  import { SVGProps } from 'react';

  export interface LucideIconProps extends SVGProps<SVGSVGElement> {
    size?: number | string;
    strokeWidth?: number | string;
    color?: string;
  }

  export type LucideIcon = (props: LucideIconProps) => JSX.Element;

  export const Network: LucideIcon;
  export const Users: LucideIcon;
  export const MapPin: LucideIcon;
  export const Compass: LucideIcon;
  export const Globe2: LucideIcon;
  export const Landmark: LucideIcon;
  export const Search: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Sparkles: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const ArrowDownRight: LucideIcon;
  export const Menu: LucideIcon;
  export const X: LucideIcon;

  export default LucideIcon;
}