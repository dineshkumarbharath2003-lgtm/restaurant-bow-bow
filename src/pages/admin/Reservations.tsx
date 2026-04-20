import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Check, X } from 'lucide-react';

export default function Reservations() {
  const { adminInfo } = useAdminStore();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = { Authorization: `Bearer ${adminInfo?.token}` };

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:5000/api/reservations', { headers });
      setReservations(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await axios.put(`http://localhost:5000/api/reservations/${id}`, { status: newStatus }, { headers });
      setReservations((prev: any) =>
        prev.map((r: any) => (r._id === id ? { ...r, status: newStatus } : r))
      );
    } catch (error) {
      console.error(error);
      alert('Failed to update status');
    }
  };

  if (loading) return <div className="p-8">Loading reservations...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">RESERVATIONS</h1>
        <p className="text-neutral-500">Manage all incoming table bookings.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-500 text-sm">
              <th className="p-4 font-medium">Guest Name</th>
              <th className="p-4 font-medium">Phone</th>
              <th className="p-4 font-medium">Date & Time</th>
              <th className="p-4 font-medium">Guests</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r: any) => (
              <tr key={r._id} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                <td className="p-4 font-medium text-deep-charcoal">{r.name}</td>
                <td className="p-4 text-neutral-500">{r.phone}</td>
                <td className="p-4 font-mono text-sm">
                  {new Date(r.date).toLocaleDateString()} at {r.time}
                </td>
                <td className="p-4">{r.guests} People</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    r.status === 'approved' ? 'bg-green-100 text-green-700' :
                    r.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {r.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  {r.status === 'pending' && (
                    <>
                      <button onClick={() => updateStatus(r._id, 'approved')} className="bg-green-100 text-green-600 hover:bg-green-200 p-2 rounded-lg transition-colors inline-block" title="Approve">
                        <Check size={18} />
                      </button>
                      <button onClick={() => updateStatus(r._id, 'rejected')} className="bg-red-100 text-red-600 hover:bg-red-200 p-2 rounded-lg transition-colors inline-block" title="Reject">
                        <X size={18} />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {reservations.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">No reservations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
