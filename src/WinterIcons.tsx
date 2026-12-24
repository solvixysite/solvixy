import { winterIcons } from "./winter-icons";

interface IconProps {
  className?: string;
}

export function CandyCaneIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.candyCane;
  return <Icon className={className} />;
}

export function GingerbreadIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.gingerbread;
  return <Icon className={className} />;
}

export function MiniTreeIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.tree;
  return <Icon className={className} />;
}

export function OrnamentIcon({
  variant = "gold",
  className = "",
}: IconProps & { variant?: "red" | "gold" | "lime" }) {
  const Icon = winterIcons.bauble;
  return <Icon className={`winter-ornament-${variant} ${className}`} />;
}

export function StarIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.star;
  return <Icon className={className} />;
}

export function WrappedGiftIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.gift;
  return <Icon className={className} />;
}

export function HollyIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.holly;
  return <Icon className={className} />;
}

export function StockingIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.stocking;
  return <Icon className={className} />;
}

export function BellIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.bell;
  return <Icon className={className} />;
}

export function SnowflakeIcon({ className = "" }: IconProps & { variant?: 0 | 1 }) {
  const Icon = winterIcons.snowflake;
  return <Icon className={className} />;
}

export function MittenIcon({ className = "" }: IconProps) {
  const Icon = winterIcons.mitten;
  return <Icon className={className} />;
}
