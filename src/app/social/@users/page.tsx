

'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
  
};

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data: User[]) => setUsers(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2> Пользователи</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/social/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
