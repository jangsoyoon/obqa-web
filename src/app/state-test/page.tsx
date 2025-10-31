
'use client'
import { useState } from 'react';
import { useUser } from '../stores/user/user';

const Popup = ({ onClose }: { onClose: () => void }) => {
  const { increaseUsers } = useUser();

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: 'white',
      padding: '20px',
      border: '1px solid black',
      zIndex: 1000,
    }}>
      <h2>Popup</h2>
      <button onClick={increaseUsers}>
        Increase User Count
      </button>
      <button onClick={onClose} style={{ marginLeft: 10 }}>
        Close
      </button>
    </div>
  );
};

export default function StateTestPage() {
  const { users } = useUser();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h1>Global User Count: {users}</h1>
      <button onClick={() => setIsPopupOpen(true)}>Open Popup</button>
      {isPopupOpen && <Popup onClose={() => setIsPopupOpen(false)} />}
    </div>
  );
}
