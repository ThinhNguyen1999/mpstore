import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { authService } from '../services/authService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.login(email, password);
      alert('✅ Đăng nhập thành công!');
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-brand-paper border border-brand-sand rounded-3xl shadow-warm p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Đăng nhập</h1>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Mật khẩu</label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary mt-6"
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Chưa có tài khoản?{' '}
            <a href="#/register" className="text-brand-gold font-semibold hover:underline">
              Đăng ký ngay
            </a>
          </p>

          <div className="mt-6 pt-6 border-t border-gray-300">
            <p className="text-sm text-gray-600 mb-2">Tài khoản test:</p>
            <p className="text-sm">Email: user@mpstore.com</p>
            <p className="text-sm">Mật khẩu: user123</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
