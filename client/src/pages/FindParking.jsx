import { useEffect,useState } from 'react';
import { useLocation,useNavigate } from 'react-router-dom';
import { Search,SlidersHorizontal } from 'lucide-react';
import api from '../api';
import ParkingCard from '../components/ParkingCard';
import ParkingMap from '../components/ParkingMap';
export default function FindParking(){
 const [places,setPlaces]=useState([]),[search,setSearch]=useState(''),[selected,setSelected]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const navigate=useNavigate(), location=useLocation();
 const load=async(q='')=>{setLoading(true);try{const r=await api.get('/parking',{params:q?{search:q}:{}});setPlaces(r.data);setError('')}catch(e){setError(e.response?.data?.message||'Could not load parking locations')}finally{setLoading(false)}};
 useEffect(()=>{load()},[]);
 const choose=p=>{setSelected(p);document.getElementById('results')?.scrollIntoView({behavior:'smooth',block:'start'})};
 return <main className="page"><div className="page-heading"><div><span className="eyebrow">PARKING EXPLORER</span><h1>Find a parking spot</h1><p className="muted">Choose a location and reserve a space that works for you.</p></div></div>
 <form className="search-bar" onSubmit={e=>{e.preventDefault();load(search)}}><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by location or parking name..."/><button className="btn btn-primary">Search</button></form>
 <div className="explore-grid"><section><div className="section-title"><h2>Parking locations</h2><span className="muted">{places.length} places</span></div>{loading?<p>Loading locations...</p>:error?<p className="error">{error}</p>:places.length?<div className="parking-list">{places.map(p=><ParkingCard key={p._id} place={p} onSelect={choose}/>)}</div>:<div className="empty">No parking locations found. Try another search.</div>}</section><section className="map-section"><div className="section-title"><h2>Explore map</h2><span className="muted">Kolkata sample data</span></div><ParkingMap places={places} onSelect={choose}/>{selected&&<div className="selected-place"><div><b>{selected.name}</b><small>{selected.availableCount} spaces available · ₹{selected.pricePerHour}/hr</small></div><button className="btn btn-primary btn-small" onClick={()=>navigate(`/parking/${selected._id}`)}>Choose slot</button></div>}</section></div><div id="results"></div></main>;
}
