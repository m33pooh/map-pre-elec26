'use client'

import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Custom red marker icon
const pinIcon = new L.Icon({
    iconUrl: '/marker-icon-2x-red.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

// Component to fly to a location
function FlyToLocation({ position }) {
    const map = useMap()

    useEffect(() => {
        if (position) {
            map.flyTo(position, 15)
        }
    }, [map, position])

    return null
}

export default function ElectionMap() {
    const [locations, setLocations] = useState([])
    const [sidebarVisible, setSidebarVisible] = useState(true)
    const [activeIndex, setActiveIndex] = useState(null)
    const [flyToPosition, setFlyToPosition] = useState(null)
    const markersRef = useRef({})

    // Load static data on mount
    useEffect(() => {
        fetch('/data/locations.json')
            .then(res => res.json())
            .then(data => {
                setLocations(data)
            })
            .catch(error => {
                console.error('Error loading locations:', error)
            })
    }, [])

    // Handle location click
    const handleLocationClick = (location) => {
        if (location.lat && location.lon) {
            setActiveIndex(location.index)
            setFlyToPosition([location.lat, location.lon])

            // Open popup
            if (markersRef.current[location.index]) {
                markersRef.current[location.index].openPopup()
            }
        }
    }

    // Toggle sidebar visibility
    const toggleSidebar = () => {
        setSidebarVisible(!sidebarVisible)
    }

    // Filter locations with valid coordinates
    const validLocations = locations.filter(loc => loc.lat && loc.lon)
    const foundCount = validLocations.length

    return (
        <>
            {/* Sidebar */}
            {sidebarVisible && (
                <div className="sidebar">
                    <div className="sidebar-header">
                        <h1>จุดเลือกตั้ง กทม.</h1>
                        <p>รวมสถานที่เลือกตั้งกลาง</p>
                        <div className="sidebar-header-meta">
                            <span>{foundCount}/{locations.length} จุด</span>
                            <button className="toggle-sidebar-btn" onClick={toggleSidebar}>
                                ซ่อน
                            </button>
                        </div>
                    </div>
                    <ul className="location-list">
                        {locations.map((location) => (
                            <li
                                key={location.index}
                                className={`location-item ${activeIndex === location.index ? 'active' : ''}`}
                                onClick={() => handleLocationClick(location)}
                            >
                                <span className="badge">{location.district}</span>
                                <div className="location-title">{location.place}</div>
                                <div className="location-area">{location.area}</div>
                                {location.lat && location.lon ? (
                                    <div className="location-status found">✓ ปักหมุดแล้ว</div>
                                ) : (
                                    <div className="location-status error">❌ ไม่พบพิกัด</div>
                                )}
                            </li>
                        ))}
                        {locations.length === 0 && (
                            <li className="location-item">
                                <div className="location-status loading">กำลังโหลดข้อมูล...</div>
                            </li>
                        )}
                    </ul>
                </div>
            )}

            {/* Show sidebar button when hidden */}
            {!sidebarVisible && (
                <button className="show-sidebar-btn" onClick={toggleSidebar}>
                    แสดงรายการ
                </button>
            )}

            {/* Map Container */}
            <MapContainer
                center={[13.7563, 100.5018]}
                zoom={11}
                className="map-container"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <FlyToLocation position={flyToPosition} />

                {validLocations.map((location) => (
                    <Marker
                        key={location.index}
                        position={[location.lat, location.lon]}
                        icon={pinIcon}
                        ref={(ref) => {
                            if (ref) {
                                markersRef.current[location.index] = ref
                            }
                        }}
                    >
                        <Popup>
                            <b>{location.district}</b>
                            <br />
                            {location.place}
                            <br />
                            <span className="popup-area">({location.area})</span>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </>
    )
}
