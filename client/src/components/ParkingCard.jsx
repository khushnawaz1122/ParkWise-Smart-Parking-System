import { MapPin, ParkingCircle, ArrowUpRight } from 'lucide-react';
export default function ParkingCard({place,onSelect}) {
  return <article className="parking-card"><div className="parking-card-top"><span className="mini-icon"><ParkingCircle size={20}/></span><span className={place.availableCount?'status status-green':'status status-red'}>{place.availableCount} available</span></div>
    <h3>{place.name}</h3><p className="muted"><MapPin size={14}/>{place.address}</p>
    <div className="card-bottom"><div><strong>₹{place.pricePerHour}</strong><small>/ hour</small></div><button className="btn btn-primary btn-small" onClick={()=>onSelect(place)}>View slots <ArrowUpRight size={15}/></button></div>
  </article>;
}
