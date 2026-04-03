import React from 'react';
import { ArrowRight, Leaf, Star, ShieldCheck, Truck, Clock } from 'lucide-react';
import { useProductFilter } from '../../hooks/useLocSanPham';

export default function TrangChu({ setGioHang }) {
  const { cayHienThi } = useProductFilter();
  
  const categories = [
    { id: 1, name: 'Bonsai Nghệ Thuật', image: 'https://images.unsplash.com/photo-1599598425947-33002629ee98?auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Cây Trong Nhà', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'Cây Để Bàn', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Chậu & Phụ Kiện', image: 'https://images.unsplash.com/photo-1416879598056-0cbb04922ba4?auto=format&fit=crop&w=600&q=80' },
  ];

  // Lấy 4 sản phẩm tiêu biểu từ dữ liệu API
  const featuredProducts = (cayHienThi && cayHienThi.length > 0 ? cayHienThi : []).slice(0, 4).map((cay) => {
    const tenHienThi = cay.tenCay || cay.ten || cay.Ten || "Cây chưa đặt tên";
    const giaHienThi = Number(cay.gia || cay.Gia || 0).toLocaleString('vi-VN');
    const tenFileAnh = cay.anh || cay.Anh || "";

    return {
      id: cay.id || cay.Id,
      name: tenHienThi,
      price: giaHienThi + ' ₫',
      oldPrice: null,
      tag: cay.id === 1 ? 'Bán chạy' : null,
      image: tenFileAnh ? `/images/${tenFileAnh}` : "https://via.placeholder.com/300?text=Loi+Anh",
      rawData: cay
    };
  });

  return (
    <div className="bg-white text-stone-800 font-sans selection:bg-emerald-200">
      
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Phòng khách ngập tràn cây xanh" 
            className="w-full h-full object-cover object-center scale-105 transform hover:scale-100 transition-transform duration-[10s] ease-out"
          />
          <div className="absolute inset-0 bg-stone-900/30"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <p className="text-emerald-200 text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-4">
            Bộ sưu tập mùa xuân
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-md">
            Mang Thiên Nhiên Vào <br/> Ngôi Nhà Của Bạn
          </h1>
          <p className="text-stone-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light drop-shadow">
            Tạo điểm nhấn tinh tế và thanh lọc không khí cho căn hộ của bạn với bộ sưu tập cây cảnh trong nhà và bonsai nghệ thuật tuyển chọn.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center">
              Khám Phá Ngay <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/50 text-white px-8 py-4 rounded-full font-medium text-lg transition-all w-full sm:w-auto">
              Tìm Hiểu Thêm
            </button>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-100 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center md:justify-start space-x-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-700">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800">Chất lượng đảm bảo</h3>
                <p className="text-stone-500 text-sm">Cây khỏe mạnh, không sâu bệnh</p>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-center space-x-4">
              <div className="bg-amber-100 p-3 rounded-full text-amber-700">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800">Giao hàng cẩn thận</h3>
                <p className="text-stone-500 text-sm">Đóng gói chuyên dụng, an toàn</p>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-end space-x-4">
              <div className="bg-stone-200 p-3 rounded-full text-stone-700">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800">Hỗ trợ trọn đời</h3>
                <p className="text-stone-500 text-sm">Tư vấn chăm sóc cây miễn phí</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">Danh Mục Sản Phẩm</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {categories.map((category) => (
              <div key={category.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl aspect-square mb-4">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <h3 className="text-center font-medium text-lg text-stone-800 group-hover:text-emerald-600 transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">Sản Phẩm Nổi Bật</h2>
              <p className="text-stone-500 max-w-xl">Những chậu cây được yêu thích nhất, sẵn sàng mang đến sức sống mới cho không gian của bạn.</p>
            </div>
            <a href="#" className="hidden md:flex items-center text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
              Xem tất cả <ArrowRight size={18} className="ml-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-xl group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-100 mb-4">
                  {product.tag && (
                    <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-emerald-800 uppercase tracking-wide">
                      {product.tag}
                    </div>
                  )}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    onError={(e) => (e.target.src = "https://via.placeholder.com/300?text=Loi+Anh")} 
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <button 
                      className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-lg"
                      onClick={() => setGioHang && setGioHang(product.rawData)}
                    >
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
                
                <div className="px-2">
                  <div className="flex items-center space-x-1 mb-2 text-amber-400">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs text-stone-400 ml-1">(12)</span>
                  </div>
                  <h3 className="font-serif text-lg text-stone-800 mb-1 line-clamp-1">{product.name}</h3>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-semibold text-emerald-700 text-lg">{product.price}</span>
                    {product.oldPrice && (
                      <span className="text-stone-400 text-sm line-through">{product.oldPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
             <button className="border border-stone-300 text-stone-700 px-6 py-3 rounded-full font-medium hover:bg-stone-100 transition-colors w-full">
               Xem tất cả sản phẩm
             </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-950 rounded-3xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Nghệ Thuật Sống Xanh Từ Gốc Rễ</h2>
              <p className="text-emerald-100/80 text-lg mb-8 font-light leading-relaxed">
                Tại Mộc Trà, chúng tôi tin rằng mỗi cái cây đều mang một câu chuyện. Chúng tôi tự tay chăm sóc và tạo dáng từng chậu bonsai, chọn lọc những cây trong nhà khỏe mạnh nhất để mang đến bình yên cho góc nhỏ của bạn.
              </p>
              <div>
                <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
                  Đọc Câu Chuyện Của Chúng Tôi
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=1000&q=80" 
                alt="Chăm sóc cây cảnh" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-stone-900 text-stone-300 py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <div className="flex items-center mb-6">
              <Leaf className="h-8 w-8 text-emerald-500 mr-2" />
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Mộc<span className="text-amber-500">Trà</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Hệ sinh thái cây cảnh nghệ thuật và không gian sống xanh. Mang thiên nhiên vào từng ngóc ngách ngôi nhà bạn.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Cửa Hàng</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Cây Trong Nhà</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Bonsai Nghệ Thuật</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Chậu & Phụ Kiện</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Quà Tặng Doanh Nghiệp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Hỗ Trợ</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Hướng dẫn chăm sóc</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Chính sách vận chuyển</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Đổi trả & Bảo hành</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Đăng Ký Nhận Tin</h4>
            <p className="text-stone-400 text-sm mb-4">Nhận cẩm nang chăm sóc cây và ưu đãi độc quyền.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="bg-stone-800 border border-stone-700 text-white px-4 py-3 rounded-l-lg focus:outline-none focus:border-emerald-500 w-full text-sm"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-r-lg transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-stone-500 text-sm">© 2026 Mộc Trà Plant Shop. Bảo lưu mọi quyền.</p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-stone-500">
            <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
            <a href="#" className="hover:text-white transition-colors">Bảo mật</a>
          </div>
        </div>
      </footer>

    </div>
  );
}