import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginAsync } from '../features/authSlice';

export const Login = () => {
  const dispatch = useDispatch();
  const { user, status, error } = useSelector((s) => s.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const valid = /^[a-zA-Z0-9_]{3,20}$/.test(username) && password.length >= 6;

    setIsValid(valid);
    setMessage(valid ? '' : 'Enter a valid username with 6+ character password');
  }, [username, password]);

  useEffect(() => {
    if (user) setMessage(`Welcome, ${user.username}!`);
  }, [user]);

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(loginAsync({ username, password }));
  };

  return (
    <div className="h-[100vh] w-full flex items-center justify-center bg-[url('/src/assets/backgrounds/ninja2.jpg')] bg-cover bg-center">
      <div className="w-[40%] h-[60%] flex flex-col justify-evenly items-center bg-black/60 backdrop-blur-[5px] rounded-2xl text-white">
        <h1 className="text-3xl md:text-4xl text-center mb-4">Login</h1>

        <form onSubmit={onSubmit} className="w-[70%] h-[70%] flex justify-evenly flex-col">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white text-black text-center rounded-md w-full h-[15%]"
              placeholder="Enter username"
            />  {/* Username Field */}

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white text-black text-center rounded-md w-full h-[15%]"
              placeholder="Enter password"
            />

          {message && (
            <p className="text-xs">{message}</p>
          )}

          <button
            type="submit"
            disabled={!isValid || status === 'loading'}
            className="bg-white text-black rounded-md disabled:opacity-50 hover:bg-[#A3A3A3] transition-colors duration-500 w-full h-[15%]"
          >
            {status === 'loading' ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {error && <p className="text-red-300 text-sm mt-3">{error}</p>}
      </div>
    </div>
  );
};