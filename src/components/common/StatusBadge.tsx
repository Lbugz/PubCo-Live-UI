import React from 'react';
interface StatusBadgeProps {
  status: 'accessible' | 'restricted' | 'error' | 'editorial' | 'api' | string;
  size?: 'sm' | 'md';
}
export function StatusBadge({
  status,
  size = 'md'
}: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status.toLowerCase()) {
      case 'accessible':
        return 'bg-success/10 text-success border-success/20';
      case 'restricted':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'error':
        return 'bg-error/10 text-error border-error/20';
      case 'editorial':
        return 'bg-purple/10 text-purple border-purple/20';
      case 'api':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'high 8':
        return 'bg-success/10 text-success border-success/20';
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'running':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'pending':
        return 'bg-white/5 text-textSecondary border-white/10';
      case 'critical':
        return 'bg-error/10 text-error border-error/20';
      case 'high':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'medium':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      default:
        return 'bg-white/5 text-textSecondary border-white/10';
    }
  };
  const sizeClasses = size === 'sm' ? 'text-xs px-2.5 py-1' : 'text-sm px-3 py-1.5';
  return <span className={`inline-flex items-center rounded-full font-medium border backdrop-blur-sm ${sizeClasses} ${getStatusStyles()}`}>
      {status}
    </span>;
}