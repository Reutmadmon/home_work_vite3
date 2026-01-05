import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import { Icon } from 'leaflet';

const myIcon1 = new Icon ({
    iconUrl: "/images/Icon1.png",
    iconSize:[30,45],
    iconAnchor:[15,45],
    popupAnchor:[0,-45]
})
export default function MapPage() {
  return (
    <div className="container">
      <MapContainer center={[32.052445, 34.802483]} zoom={20} scrollWheelZoom={false}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[32.052445, 34.802483]} icon={myIcon1}> 
            <Popup>
                <h1> בית</h1>
            </Popup>
        </Marker>
        <Marker position={[32.052445, 34.802235]} icon={myIcon1}> 
            <Tooltip>
                <h1>ליד בית</h1>
            </Tooltip>
        </Marker>
      </MapContainer>
    </div>
  )
}
