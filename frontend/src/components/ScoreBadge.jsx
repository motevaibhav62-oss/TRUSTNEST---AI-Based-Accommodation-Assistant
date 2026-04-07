import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ScoreBadge = ({ score, type = 'default', size = 'md' }) => {
  const getScoreLevel = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const level = getScoreLevel(score);

  const levelConfig = {
    high: {
      bg: 'bg-green-50 dark:bg-green-950/30',
      border: 'border-green-200 dark:border-green-900',
      text: 'text-green-700 dark:text-green-400',
      icon: CheckCircle,
    },
    medium: {
      bg: 'bg-yellow-50 dark:bg-yellow-950/30',
      border: 'border-yellow-200 dark:border-yellow-900',
      text: 'text-yellow-700 dark:text-yellow-400',
      icon: AlertCircle,
    },
    low: {
      bg: 'bg-red-50 dark:bg-red-950/30',
      border: 'border-red-200 dark:border-red-900',
      text: 'text-red-700 dark:text-red-400',
      icon: XCircle,
    },
  };

  const config = levelConfig[level];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      data-testid={`score-badge-${type}`}
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${config.bg} ${config.border} ${config.text} ${sizeClasses[size]}`}
    >
      <Icon className="h-3.5 w-3.5" />
      <span style={{ fontFamily: 'Chivo Mono' }}>{score}%</span>
    </motion.div>
  );
};

export default ScoreBadge;