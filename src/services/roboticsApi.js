const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getPublishedProjects() {
  const res = await fetch(`${API_BASE}/robotics-projects?status=published`);
  if (!res.ok) throw new Error('Failed to load robotics projects');
  return res.json();
}
