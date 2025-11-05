import { fetchUser } from '../../lib/api';

export default async function UserCard() {
  const user = await fetchUser();
  return (
    <section style={{ padding: 16, border: '1px solid #eee', borderRadius: 12, marginBottom: 16 }}>
      <h2 style={{ fontSize: 20 }}>👤 User</h2>
      <p><b>Name:</b> {user.name} <b>Role:</b> {user.role}</p>
    </section>
  );
}
