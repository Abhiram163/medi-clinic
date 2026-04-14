import { motion } from 'framer-motion';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import type { SvgIconComponent } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: SvgIconComponent;
  trend?: number;
  gradient: string;
}

export default function StatCard({ title, value, icon: Icon, trend, gradient }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`${gradient} relative overflow-hidden rounded-2xl p-5 text-white shadow-lg`}
    >
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
      <div className="absolute -right-2 -bottom-6 h-20 w-20 rounded-full bg-white/5" />
      <div className="relative z-10">
        <div className="mb-3 flex items-center justify-between">
          <div className="rounded-lg bg-white/20 p-2">
            <Icon style={{ fontSize: 22 }} />
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${trend >= 0 ? 'bg-white/20' : 'bg-white/20'}`}>
              {trend >= 0 ? <TrendingUpIcon style={{ fontSize: 14 }} /> : <TrendingDownIcon style={{ fontSize: 14 }} />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="mt-0.5 text-sm text-white/80">{title}</p>
      </div>
    </motion.div>
  );
}
