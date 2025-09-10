import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function PostModal({ params }: { params: { id: string } }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  const post = await res.json();

  if (!post.id) return notFound();

  return (
    <div style={{
      position: 'fixed',
      top: '20%',
      left: '25%',
      width: '50%',
      background: 'white',
      border: '1px solid #ccc',
      padding: '20px',
      zIndex: 1000,
      boxShadow: '0 0 10px rgba(0,0,0,0.2)'
    }}>
      <h2> {post.title}</h2>
      <p>{post.body}</p>

      <Link href="/social" style={{ marginTop: '20px', display: 'inline-block', color: 'blue' }}>
         Закрыть
      </Link>
    </div>
  );
}

