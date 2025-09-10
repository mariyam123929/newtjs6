
'use client';

import { useEffect } from 'react';

export default function UserError({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ padding: 20, textAlign: 'center', color: 'red' }}>
      <p>Ошибка при загрузке данных пользователя.</p>
      <pre>{error.message}</pre>
    </div>
  );
}
