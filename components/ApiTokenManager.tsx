'use client'

import React, { useState } from 'react'
import { Key, Save, Eye, EyeOff } from 'lucide-react'
import styles from './ApiTokenManager.module.css'

interface ApiTokenManagerProps {
  token: string
  onTokenSave: (token: string) => void
}

const ApiTokenManager: React.FC<ApiTokenManagerProps> = ({ token, onTokenSave }) => {
  const [inputToken, setInputToken] = useState(token)
  const [showToken, setShowToken] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (inputToken.trim()) {
      onTokenSave(inputToken.trim())
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Key size={20} />
        <h2>X API Token Yönetimi</h2>
      </div>
      <div className={styles.inputGroup}>
        <div className={styles.inputWrapper}>
          <input
            type={showToken ? 'text' : 'password'}
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
            placeholder="Bearer Token'ınızı buraya yapıştırın"
            className={styles.input}
          />
          <button
            type="button"
            onClick={() => setShowToken(!showToken)}
            className={styles.toggleButton}
            aria-label={showToken ? 'Token\'ı gizle' : 'Token\'ı göster'}
          >
            {showToken ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <button
          onClick={handleSave}
          className={styles.saveButton}
          disabled={!inputToken.trim()}
        >
          <Save size={18} />
          {saved ? 'Kaydedildi!' : 'Kaydet'}
        </button>
      </div>
      {token && (
        <div className={styles.status}>
          <span className={styles.statusDot}></span>
          Token kaydedildi
        </div>
      )}
    </div>
  )
}

export default ApiTokenManager