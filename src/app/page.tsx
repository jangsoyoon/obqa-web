'use client'

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export default function Page() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['hello'],
    queryFn: async () => {
      const res = await axios.get('/api/hello'); // route.ts 경로
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching message</p>;

  return (
    <div style={{ padding: 20 }}>
      <p>{data.message ?? data}</p>
    </div>
  );
}
