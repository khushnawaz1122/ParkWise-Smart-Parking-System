import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { MapPin, ArrowLeft, Clock3 } from 'lucide-react';
export default function ParkingDetail() {
    const { id } = useParams(), [place, setPlace] = useState(null), [slot, setSlot] = useState(''), [start, setStart] = useState(''), [end, setEnd] = useState(''), [error, setError] = useState(''), [message, setMessage] = useState('');
    const { user } = useAuth(), navigate = useNavigate();
    useEffect(() => { api.get(`/parking/${id}`).then(r => setPlace(r.data)).catch(e => setError(e.response?.data?.message || 'Unable to load location')) }, [id]);
    const book = async e => { e.preventDefault(); setError(''); setMessage(''); if (!user) return navigate('/login'); try { const r = await api.post('/bookings', { parkingId: id, slotId: slot, startTime: start, endTime: end }); setMessage(`Booking confirmed for slot ${r.data.slotNumber}. Total: ₹${r.data.totalPrice}`); setPlace(await api.get(`/parking/${id}`).then(x => x.data)); setSlot('') } catch (e) { setError(e.response?.data?.message || 'Booking failed') } };
    if (!place) return <main className="page">{error || 'Loading parking location...'}</main>;
    const available = place.slots.filter(s => s.status === 'available');
    return <main className="page narrow"><button className="back-link" onClick={() => navigate('/find')}><ArrowLeft size={16} /> Back to parking</button><div className="detail-header"><span className="eyebrow">PARKING LOCATION</span><h1>{place.name}</h1><p className="muted"><MapPin size={15} />{place.address}</p><div className="price-line"><b>₹{place.pricePerHour}</b> / hour <span className="status status-green">{available.length} of {place.slots.length} available</span></div></div>
        <div className="booking-layout"><section className="panel"><h2>Select a parking slot</h2><div className="slot-legend"><span><i className="legend-free" /> Available</span><span><i className="legend-taken" /> Unavailable</span><span><i className="legend-picked" /> Selected</span></div><div className="slot-grid">{place.slots.map(s => <button key={s._id} disabled={s.status !== 'available'} onClick={() => setSlot(s._id)} className={`slot ${s.status === 'occupied' ? 'taken' : ''} ${slot === s._id ? 'picked' : ''}`}>{s.number}</button>)}</div></section>
            <form className="panel booking-form" onSubmit={book}><h2>Reserve your spot</h2><label>Start date & time<input type="datetime-local" required value={start} onChange={e => setStart(e.target.value)} /></label><label>End date & time<input type="datetime-local" required value={end} onChange={e => setEnd(e.target.value)} /></label><div className="chosen-slot"><span>Selected slot</span><b>{place.slots.find(s => s._id === slot)?.number || 'Choose a slot'}</b></div>{error && <p className="error">{error}</p>}{message && <p className="success">{message}</p>}<button disabled={!slot} className="btn btn-primary btn-full">Confirm booking</button><small className="muted"><Clock3 size={13} /> Price is calculated by rounded-up hours.</small></form></div></main>;
}
