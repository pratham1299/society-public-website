import * as LucideIcons from 'lucide-react';
import type { LucideProps } from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string;
  fallback?: string;
}

export function DynamicIcon({ name, fallback = 'Shield', ...props }: DynamicIconProps) {
  const IconComponent = (LucideIcons as Record<string, any>)[name] || (LucideIcons as Record<string, any>)[fallback] || LucideIcons.Shield;
  return <IconComponent {...props} />;
}
