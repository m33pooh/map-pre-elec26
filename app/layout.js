import './globals.css'
import 'leaflet/dist/leaflet.css'

export const metadata = {
    title: 'แผนที่จุดเลือกตั้ง กทม.',
    description: 'รวมสถานที่เลือกตั้งกลาง กรุงเทพมหานคร',
}

export default function RootLayout({ children }) {
    return (
        <html lang="th">
            <body>{children}</body>
        </html>
    )
}
