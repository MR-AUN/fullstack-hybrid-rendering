const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function fetchJSON(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    cache: 'no-store', // ไม่ cache เพื่อเห็นผลรีเฟรชชัดเจน
  });
  if (!res.ok) throw new Error(`Fetch ${path} failed: ${res.status}`);
  return res.json();
}

export const fetchUser = () => fetchJSON('/user');
export const fetchPosts = () => fetchJSON('/posts');
export const fetchComments = () => fetchJSON('/comments');
