import './App.css';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import Auth from './pages/auth';
import Chat from './pages/chat';
import Profile from './pages/profile';
import useInfo from './hooks/useInfo';
import { auth_getToken, auth_getUserData } from './utils/constants';
import { toast } from 'sonner';

function CheckProfile({ children }) {
  const navigate = useNavigate();
  const { info } = useInfo();

  if (info?.email.length == 0) {
    navigate('/auth');
  };

  if (info?.email.length > 0) {
    if (info.profileSetup) {
      navigate('/chat');
    }
  }

  return children;
}

function CheckChat({ children }) {
  const navigate = useNavigate();
  const { info } = useInfo();

  if (info?.email.length == 0) {
    navigate('/auth');
  };
  if (info?.email.length > 0) {
    if (!info.profileSetup) {
      navigate('/profile');
    }
  }
  return children;
}

function CheckAuth({ children }) {
  const navigate = useNavigate();
  const { info } = useInfo();
  if (info?.email.length > 0) {
    navigate('/chat');
  }

  return children;
}

function App() {
  const navigate = useNavigate();
  const { info, setInfo } = useInfo();
  useEffect(() => {
    const getInfo = async () => {
      try {
        const res = await fetch(`${auth_getUserData}`, {
          method: 'GET',
          credentials: 'include',
        });
        const result = await res.json();
        if (!result.success) {
          return;
        }
        setInfo(result.user);
      } catch (error) {
        toast.error('Something Went Wrong');
      }
    };
    getInfo();
  }, [navigate, setInfo]);

  return (
    <Routes>
      <Route path="/auth" element={<CheckAuth><Auth /></CheckAuth>} />
      <Route path="/chat" element={<CheckChat><Chat /></CheckChat>} />
      <Route path="/profile" element={<CheckProfile><Profile /></CheckProfile>} />
      <Route path="*" element={<Navigate to="/auth" />} />
    </Routes>
  );
}

export default App;
