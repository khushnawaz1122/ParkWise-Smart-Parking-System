import { useEffect,useState } from 'react';
import api from '../api';
import { CalendarDays,MapPin } from 'lucide-react';
export default function Bookings(){
 const [rows,setRows]=useState([]),[error,setError]=useState('');
 const load=()=>api.get('/bookings/mine').then(r=>setRows(r.data)).catch(e=>setError(e.response?.data?.message||'Could not load bookings'));
 useEffect(()=>{load()},[]);
 const cancel=async id=>{if(!confirm('Cancel this booking?'))return;try{await api.patch(`/bookings/${id}/cancel`);load()}catch(e){setError(e.response?.data?.message||'Could not cancel booking')}};
 return <main className="page"><div className="page-heading"><div><span className="eyebrow">YOUR ACTIVITY</span><h1>My bookings</h1><p className="muted">Review and manage your parking reservations.</p></div></div>{error&&<p className="error">{error}</p>}<div className="table-wrap"><table><thead><tr><th>Parking location</th><th>Slot</th><th>Time</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>{rows.map(b=><tr key={b._id}><td><b>{b.parking?.name||'Parking location'}</b><small><MapPin size={13}/>{b.parking?.address}</small></td><td>{b.slotNumber}</td><td>{new Date(b.startTime).toLocaleString()}<small>to {new Date(b.endTime).toLocaleString()}</small></td><td>₹{b.totalPrice}</td><td><span className={`status ${b.status==='confirmed'?'status-green':'status-red'}`}>{b.status}</span></td><td>{b.status==='confirmed'&&<button className="btn btn-light btn-small" onClick={()=>cancel(b._id)}>Cancel</button>}</td></tr>)}</tbody></table>{!rows.length&&<div className="empty">You have no bookings yet.</div>}</div></main>;
}
