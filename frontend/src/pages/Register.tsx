import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { authService } from '../services/authService';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.register(
        formData.name,
        formData.email,
        formData.password,
        formData.phone,
        formData.address
      );
      alert('✅ Đăng ký thành công!');
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-brand-paper border border-brand-sand rounded-3xl shadow-warm p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Đăng ký tài khoản</h1>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Tên</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Mật khẩu</label>
              <input
                type="password"
                name="password"
                required
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Số điện thoại</label>
              <input
                type="tel"
                name="phone"
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Địa chỉ</label>
              <input
                type="text"
                name="address"
                className="w-full px-4 py-3 border border-brand-sand bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary mt-6"
            >
              {loading ? 'Đang đăng ký...' : 'Đăng ký'}
            </button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Đã có tài khoản?{' '}
            <a href="#/login" className="text-brand-gold font-semibold hover:underline">
              Đăng nhập
            </a>
          </p>
        </div>
      </div>
    </Layout>
  );
}
