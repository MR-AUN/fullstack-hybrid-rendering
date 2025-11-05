import { fetchComments } from '../../lib/api';

export default async function Comments() {
  const comments = await fetchComments();
  return (
    <section style={{ padding: 16, border: '1px solid #eee', borderRadius: 12 }}>
      <h2 style={{ margin: 0, fontSize: 20 }}>💬 Comments (streamed)</h2>
      <ul style={{ marginTop: 8 }}>
        {comments.map(c => (
          <li key={c.id}>{c.text}</li>
        ))}
      </ul>
    </section>
  );
}
