'use client'

import dynamic from 'next/dynamic'

// Dynamically import the map component with no SSR (Leaflet requires window)
const ElectionMap = dynamic(() => import('../components/ElectionMap'), {
    ssr: false,
    loading: () => (
        <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p className="loading-text">กำลังโหลดแผนที่...</p>
        </div>
    )
})

export default function Home() {
    return (
        <main>
            <ElectionMap />
        </main>
    )
}
