const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function submitWorkshopRequest(data) {
  const res = await fetch(`${API_BASE}/workshop-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Submission failed' }));
    throw new Error(err.message || 'Failed to submit workshop request');
  }

  return res.json();
}
