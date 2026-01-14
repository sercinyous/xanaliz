'use client'

import React from 'react'
import styles from './DataTable.module.css'

interface TableRow {
  id: number
  source: string
  visits: number
  conversion: string
  revenue: string
}

interface DataTableProps {
  data: TableRow[]
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Trafik Kaynakları</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Kaynak</th>
              <th>Ziyaret</th>
              <th>Dönüşüm</th>
              <th>Gelir</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>
                  <span className={styles.source}>{row.source}</span>
                </td>
                <td>{row.visits.toLocaleString('tr-TR')}</td>
                <td>
                  <span className={styles.conversion}>{row.conversion}</span>
                </td>
                <td className={styles.revenue}>{row.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable