export default function CommentsSkeleton({ label = "Loading..." }) {
  return (
    <section style={{ padding: 16, border: '1px solid #eee', borderRadius: 12, opacity: 0.6 }}>
      <h2 style={{ fontSize: 20 }}>💤 {label}</h2>
      <p>Loading data...</p>
    </section>
  );
}
