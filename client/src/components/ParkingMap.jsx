import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
const pin = new L.Icon({ iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', iconRetinaUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png', shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png', iconSize:[25,41], iconAnchor:[12,41] });
export default function ParkingMap({ places, onSelect }) {
  return <div className="map-wrap"><MapContainer center={[22.5726,88.3639]} zoom={12} scrollWheelZoom className="map">
    <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
    {places.map(p=><Marker key={p._id} position={[p.latitude,p.longitude]} icon={pin}><Popup><b>{p.name}</b><br/>{p.availableCount} spaces available<br/>₹{p.pricePerHour}/hour<br/><button className="map-link" onClick={()=>onSelect(p)}>View spaces →</button></Popup></Marker>)}
  </MapContainer></div>;
}
