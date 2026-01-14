'use client'

import React from 'react'
import { BarChart3 } from 'lucide-react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <BarChart3 size={28} />
          <h1>X Analytics Panel</h1>
        </div>
      </div>
    </header>
  )
}

export default Header