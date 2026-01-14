'use client'

import React from 'react'
import { Users, Activity, TrendingUp, DollarSign, ArrowUp, ArrowDown } from 'lucide-react'
import styles from './MetricCard.module.css'

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: 'users' | 'activity' | 'trending-up' | 'dollar'
}

const iconMap = {
  users: Users,
  activity: Activity,
  'trending-up': TrendingUp,
  dollar: DollarSign
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, trend, icon }) => {
  const Icon = iconMap[icon]

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <Icon size={24} />
        </div>
        <span className={`${styles.change} ${styles[trend]}`}>
          {trend === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          {change}
        </span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.value}>{value}</p>
      </div>
    </div>
  )
}

export default MetricCard