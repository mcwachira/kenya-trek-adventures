/**
 * Scarcity banner helper function for tour cards
 * Returns appropriate scarcity message based on spots left
 */

export interface ScarcityBanner {
  show: boolean;
  message: string;
  type: 'urgent' | 'warning' | 'none';
}

export function getScarcityBanner(spotsLeft?: number): ScarcityBanner {
  // If no spotsLeft data provided, don't show banner
  if (!spotsLeft || spotsLeft <= 0) {
    return { show: false, message: '', type: 'none' };
  }

  // High urgency - 3 or fewer spots left
  if (spotsLeft <= 3) {
    return {
      show: true,
      message: `🔴 Only ${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left!`,
      type: 'urgent'
    };
  }

  // Medium urgency - 8 or fewer spots left
  if (spotsLeft <= 8) {
    return {
      show: true,
      message: `⚡ ${spotsLeft} spots remaining for next departure`,
      type: 'warning'
    };
  }

  // Low availability - don't show banner
  return { show: false, message: '', type: 'none' };
}

export function getScarcityColorClass(type: 'urgent' | 'warning' | 'none'): string {
  switch (type) {
    case 'urgent':
      return 'bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400';
    case 'warning':
      return 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400';
    default:
      return '';
  }
}
