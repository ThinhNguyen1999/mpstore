import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { Product, productService } from '../services/productService';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('createdAt');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, search, page, sortBy]);

  useEffect(() => {
    loadCategories();
  }, []);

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
      const data = await productService.getProducts(page, 12, selectedCategory, search);
      setProducts(data.products);
      setTotalPages(data.pagination.pages);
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
        <h1 className="text-3xl font-bold mb-8">🛒 Sản phẩm</h1>

        {/* Filters */}
        <div className="mb-8 bg-brand-paper border border-brand-sand rounded-2xl shadow-warm p-6">
          {/* Search */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="🔍 Tìm kiếm sản phẩm..."
              className="w-full px-4 py-2 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          {/* Sort */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Sắp xếp</label>
              <select
                className="w-full px-4 py-2 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
              >
                <option value="createdAt">Mới nhất</option>
                <option value="price">Giá: Thấp đến cao</option>
                <option value="-price">Giá: Cao đến thấp</option>
                <option value="name">Tên (A-Z)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Danh mục</label>
              <select
                className="w-full px-4 py-2 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">Tất cả danh mục</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Category buttons */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => {
                setSelectedCategory('');
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedCategory === '' ? 'bg-brand-gold text-white' : 'bg-white text-brand-taupe border border-brand-sand hover:bg-brand-cream'
              }`}
            >
              Tất cả
            </button>
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === cat ? 'bg-brand-gold text-white' : 'bg-white text-brand-taupe border border-brand-sand hover:bg-brand-cream'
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
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Trước
                </button>
                
                <div className="flex gap-1 items-center">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i + 1)}
                      className={`px-3 py-2 rounded-lg ${
                        page === i + 1
                          ? 'bg-brand-gold text-white'
                          : 'border border-brand-sand bg-white hover:bg-brand-cream'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sau →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Không tìm thấy sản phẩm nào</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
