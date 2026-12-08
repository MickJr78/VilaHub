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
  export const ArrowUpRight: LucideIcon;
  export const Menu: LucideIcon;
  export const X: LucideIcon;
  export const Mail: LucideIcon;
  export const Lock: LucideIcon;
  export const Eye: LucideIcon;
  export const EyeOff: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const Loader2: LucideIcon;
  export const CheckCircle: LucideIcon;
  export const RotateCcw: LucideIcon;
  export const Phone: LucideIcon;
  export const Shield: LucideIcon;
  export const Settings: LucideIcon;
  export const LogOut: LucideIcon;
  export const Save: LucideIcon;
  export const User: LucideIcon;
  export const ArrowUpRight: LucideIcon;

  export default LucideIcon;
}