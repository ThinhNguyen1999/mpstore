import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { Product, productService } from '../services/productService';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, [selectedCategory, search]);

  const loadCategories = async () => {
    try {
      const cats = await productService.getCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getProducts(1, 12, selectedCategory, search);
      setProducts(data.products);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.productId === product._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('cartCount', String(cart.length));
    alert('✅ Đã thêm vào giỏ hàng!');
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-brand-brown text-white rounded-3xl p-8 md:p-12 mb-10 shadow-warm">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-gold/30" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <p className="text-brand-sand font-semibold uppercase tracking-[0.2em] mb-3">Tạp hóa Mai Phương</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Tiện lợi mỗi ngày,<br />đủ đầy mọi nhà</h1>
              <p className="text-lg text-brand-cream mb-7 max-w-2xl">Sản phẩm thiết yếu được chọn lọc, mua sắm dễ dàng và nhanh chóng.</p>
              <button onClick={() => navigate('/products')} className="btn bg-brand-gold text-white hover:bg-brand-paper hover:text-brand-brown">
                Khám phá sản phẩm →
              </button>
            </div>
            <img src="./products/LogoMP.jpg" alt="Logo MPStore" className="relative h-44 w-44 md:h-56 md:w-56 rounded-full object-cover ring-8 ring-white/10 shadow-2xl mx-auto" />
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="mb-4 flex gap-2">
            <input
              type="text"
              placeholder="🔍 Tìm kiếm sản phẩm..."
              className="flex-1 px-5 py-3 border border-brand-sand bg-brand-paper rounded-full focus:outline-none focus:ring-2 focus:ring-brand-gold"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedCategory === '' ? 'bg-brand-gold text-white' : 'bg-brand-paper text-brand-taupe border border-brand-sand hover:bg-brand-sand/40'
              }`}
            >
              Tất cả
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === cat ? 'bg-brand-gold text-white' : 'bg-brand-paper text-brand-taupe border border-brand-sand hover:bg-brand-sand/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">⏳ Đang tải sản phẩm...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Không tìm thấy sản phẩm nào</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
