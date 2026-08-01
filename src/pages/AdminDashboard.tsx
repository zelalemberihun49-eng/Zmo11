import React, { useState } from 'react';
import { ShoppingBag, Users, DollarSign, Package, TrendingUp, Plus, Trash2, CheckCircle, Clock, Store, CheckCircle2, XCircle } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/products';
import { Product, SellerProductSubmission } from '../types';
import { AdminUsersList } from '../components/AdminUsersList';

interface AdminDashboardProps {
  submissions?: SellerProductSubmission[];
  onApproveSubmission?: (submissionId: string) => void;
  onRejectSubmission?: (submissionId: string) => void;
  products?: Product[];
  onDeleteProduct?: (id: string) => void;
  onAddRealProduct?: (product: Product) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  submissions = [
    {
      id: 'SUB-101',
      title: 'Wello Tibeb Royal Kemis',
      amharicTitle: 'የወሎ ጥልፍ ባህላዊ ቀሚስ',
      category: 'women',
      price: 22000,
      description: 'Authentic Wello pattern loomed with gold thread and red accents.',
      sizes: ['M', 'L'],
      colors: ['Gold', 'Red'],
      stockQuantity: 5,
      images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'],
      vendorId: 'VEND-902',
      vendorStoreName: 'አበበ ባህላዊ ሱቅ (Abebe Culture Shop)',
      vendorPhone: '+251 91 122 3344',
      status: 'pending',
      submittedAt: 'Aug 1, 2026',
    },
    {
      id: 'SUB-102',
      title: 'Gojjam Handwoven Netela',
      amharicTitle: 'የጎጃም የባህል ነጠላ',
      category: 'accessories',
      price: 6500,
      description: 'Double layer fine cotton netela woven in Gojjam tradition.',
      sizes: ['Standard'],
      colors: ['White', 'Gold'],
      stockQuantity: 12,
      images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'],
      vendorId: 'VEND-905',
      vendorStoreName: 'መብራት አልባሳት (Mebrat Textiles)',
      vendorPhone: '+251 91 555 7788',
      status: 'pending',
      submittedAt: 'Jul 31, 2026',
    }
  ],
  onApproveSubmission,
  onRejectSubmission,
  products: initialProductsList,
  onDeleteProduct,
  onAddRealProduct,
}) => {
  const [products, setProducts] = useState<Product[]>(initialProductsList || SAMPLE_PRODUCTS);
  const [activeTab, setActiveTab] = useState<'stats' | 'products' | 'orders' | 'vendors' | 'payouts' | 'users'>('stats');
  const [payouts, setPayouts] = useState([
    {
      id: 'PAY-101',
      vendorName: 'አበበ ባህላዊ አልባሳት (Abebe Store)',
      bank: 'CBE (1000123456789)',
      totalSales: 50000,
      commission: 5000, // 10%
      netPayout: 45000,
      status: 'Pending',
    },
    {
      id: 'PAY-102',
      vendorName: 'መብራት አልባሳት (Mebrat Textiles)',
      bank: 'Telebirr (+251 91 555 7788)',
      totalSales: 28000,
      commission: 2800,
      netPayout: 25200,
      status: 'Completed',
    },
  ]);

  const handleReleasePayment = (id: string) => {
    setPayouts(
      payouts.map((p) => (p.id === id ? { ...p, status: 'Completed' } : p))
    );
  };
  const [pendingSubmissions, setPendingSubmissions] = useState<SellerProductSubmission[]>(submissions);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    amharicName: '',
    description: '',
    price: 15000,
    category: 'women' as Product['category'],
    subCategory: 'Habesha Kemis',
    fabric: 'Handspun Ethiopian Shemma',
    embroideryType: 'Gold Tibeb',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
    sizes: ['S', 'M', 'L'],
    stockCount: 10
  });

  const handleApprove = (sub: SellerProductSubmission) => {
    const approvedProduct: Product = {
      id: `hls-${Date.now().toString().slice(-4)}`,
      name: sub.title,
      amharicName: sub.amharicTitle,
      description: sub.description,
      price: sub.price,
      category: sub.category,
      subCategory: 'Merchant Collection',
      images: sub.images,
      sizes: sub.sizes,
      colors: [{ name: 'Standard Gold', hex: '#C9A227' }],
      isNewArrival: true,
      inStock: true,
      stockCount: sub.stockQuantity,
      rating: 5.0,
      reviewCount: 1,
      fabric: 'Handwoven Shemma',
      embroideryType: 'Ethiopian Tibeb',
      vendorId: sub.vendorId,
      vendorStoreName: sub.vendorStoreName,
    };

    setProducts([approvedProduct, ...products]);
    setPendingSubmissions(pendingSubmissions.filter(s => s.id !== sub.id));
    if (onApproveSubmission) onApproveSubmission(sub.id);
  };

  const handleReject = (subId: string) => {
    setPendingSubmissions(pendingSubmissions.filter(s => s.id !== subId));
    if (onRejectSubmission) onRejectSubmission(subId);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Product = {
      id: `hls-${(Math.random() * 899 + 100).toFixed(0)}`,
      name: newProduct.name || 'New Habesha Design',
      amharicName: newProduct.amharicName,
      description: newProduct.description || 'Authentic handwoven traditional clothing.',
      price: Number(newProduct.price),
      category: newProduct.category,
      subCategory: newProduct.subCategory,
      images: [newProduct.image],
      sizes: newProduct.sizes,
      colors: [{ name: 'Gold & White', hex: '#FFFFFF' }],
      isNewArrival: true,
      inStock: true,
      stockCount: Number(newProduct.stockCount),
      rating: 5.0,
      reviewCount: 1,
      fabric: newProduct.fabric,
      embroideryType: newProduct.embroideryType,
    };

    setProducts([created, ...products]);
    if (onAddRealProduct) onAddRealProduct(created);
    setShowAddModal(false);
  };

  const handleDeleteItem = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    if (onDeleteProduct) onDeleteProduct(id);
  };

  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Management Portal Top Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold italic text-white">Management Portal</h1>
            <p className="text-xs text-stone-400 font-mono mt-1">Helen Traditional Cloth Shop — Store Operational & Vendor Dashboard</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'stats' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'products' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              Inventory ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('vendors')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                activeTab === 'vendors' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              <Store className="w-3.5 h-3.5" /> Vendor Approvals ({pendingSubmissions.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'orders' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              Orders (14)
            </button>
            <button
              onClick={() => setActiveTab('payouts')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                activeTab === 'payouts' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5" /> Merchant Payouts
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                activeTab === 'users' ? 'bg-[#C9A227] text-black' : 'bg-black text-stone-300 border border-white/10 hover:border-white/30'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> ደንበኞች (User Security)
            </button>
          </div>
        </div>

        {/* Analytics Dashboard Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-stone-900/80 border border-stone-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between text-stone-400 text-xs uppercase mb-2">
                  <span>Gross ETB Revenue</span>
                  <DollarSign className="w-4 h-4 text-[#C9A227]" />
                </div>
                <p className="text-2xl font-bold text-[#C9A227]">1,420,500 ETB</p>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3" /> +18.4% growth from last month
                </span>
              </div>

              <div className="bg-stone-900/80 border border-stone-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between text-stone-400 text-xs uppercase mb-2">
                  <span>Completed Orders</span>
                  <ShoppingBag className="w-4 h-4 text-[#C9A227]" />
                </div>
                <p className="text-2xl font-bold text-white">128 Orders</p>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3" /> 12 Telebirr transfers verified today
                </span>
              </div>

              <div className="bg-stone-900/80 border border-stone-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between text-stone-400 text-xs uppercase mb-2">
                  <span>Active Catalog</span>
                  <Package className="w-4 h-4 text-[#C9A227]" />
                </div>
                <p className="text-2xl font-bold text-white">{products.length} Products</p>
                <span className="text-[10px] text-stone-400 mt-2 block">Shiro Meda physical sync enabled</span>
              </div>

              <div className="bg-stone-900/80 border border-stone-800 p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between text-stone-400 text-xs uppercase mb-2">
                  <span>Client Base</span>
                  <Users className="w-4 h-4 text-[#C9A227]" />
                </div>
                <p className="text-2xl font-bold text-white">340 Clients</p>
                <span className="text-[10px] text-emerald-400 mt-2 block">High retention rate</span>
              </div>
            </div>

            {/* Recent Sales Activity */}
            <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6">
              <h3 className="text-lg font-serif font-bold text-[#C9A227] mb-4">Recent Verified Transactions</h3>
              <div className="space-y-3">
                {[
                  { id: 'TRX-9821', customer: 'Tigist Haile', item: 'Royal Shewa Habesha Kemis', amount: '38,500 ETB', gateway: 'Telebirr', status: 'Completed' },
                  { id: 'TRX-9820', customer: 'Dawit Yohannes', item: 'Gondar Heritage Mens Suit', amount: '18,500 ETB', gateway: 'CBE', status: 'Processing' },
                  { id: 'TRX-9819', customer: 'Helen Bekele', item: 'Axum Crown Luxury Gown', amount: '29,000 ETB', gateway: 'Bank of Abyssinia', status: 'Completed' },
                ].map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center p-3 bg-stone-950 rounded-xl border border-stone-800 text-xs">
                    <div>
                      <span className="font-bold text-white">{tx.customer}</span>
                      <span className="text-stone-400 block text-[11px]">{tx.item} ({tx.gateway})</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-[#C9A227] block">{tx.amount}</span>
                      <span className={`text-[10px] ${tx.status === 'Completed' ? 'text-emerald-400' : 'text-amber-400'}`}>{tx.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inventory Control Tab */}
        {activeTab === 'products' && (
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-serif font-bold text-[#C9A227]">Catalog Management</h3>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 bg-[#C9A227] text-black text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#b08d20]"
              >
                <Plus className="w-4 h-4" /> Add New Item
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-300">
                <thead className="bg-stone-950 text-[#C9A227] uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800">
                  {products.map((item) => (
                    <tr key={item.id} className="hover:bg-stone-800/40">
                      <td className="p-3 flex items-center gap-3">
                        <img src={item.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                        <div>
                          <p className="font-bold text-white">{item.name}</p>
                          <p className="text-[10px] text-stone-500">{item.id}</p>
                        </div>
                      </td>
                      <td className="p-3 capitalize">{item.category}</td>
                      <td className="p-3 font-bold text-[#C9A227]">{item.price.toLocaleString()} ETB</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${item.inStock ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                          {item.inStock ? `${item.stockCount} In Stock` : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-red-400 hover:text-red-300 p-1 font-mono text-xs flex items-center gap-1"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Vendor Approvals Tab (Amazon-Style Sell on Helen System) */}
        {activeTab === 'vendors' && (
          <div className="bg-[#0A0A0A] border border-white/10 p-6 space-y-6">
            <div>
              <h3 className="text-xl font-serif font-bold italic text-[#C9A227] mb-1">
                የገባች አዲስ የነጋዴ እቃዎች ማረጋገጫ (Pending Merchant Approvals)
              </h3>
              <p className="text-xs text-stone-400 font-mono">Review vendor submissions from Shiro Meda, Kazanchis, and regional loomers before publishing to store catalog.</p>
            </div>

            {pendingSubmissions.length === 0 ? (
              <div className="text-center py-12 border border-white/5 bg-black space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-stone-300 font-serif italic text-sm">All vendor submissions have been reviewed and published!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingSubmissions.map((sub) => (
                  <div key={sub.id} className="bg-black p-5 border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#C9A227]/40 transition-colors">
                    <div className="flex items-start gap-4">
                      {sub.images && sub.images[0] ? (
                        <img src={sub.images[0]} alt="" className="w-16 h-20 object-cover border border-white/10 flex-shrink-0" />
                      ) : (
                        <div className="w-16 h-20 bg-stone-900 border border-white/10 flex items-center justify-center text-[#C9A227] font-mono text-xs">NO IMG</div>
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-base font-bold text-white italic">{sub.title}</span>
                          {sub.amharicTitle && <span className="text-xs text-[#C9A227] font-sans">({sub.amharicTitle})</span>}
                          <span className="text-[9px] bg-[#C9A227]/10 text-[#C9A227] px-2 py-0.5 border border-[#C9A227]/30 font-mono">
                            Vendor: {sub.vendorStoreName}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 mt-1 line-clamp-2 font-light">{sub.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-[10px] text-stone-500 font-mono mt-2">
                          <span>Phone: <span className="text-stone-300">{sub.vendorPhone}</span></span>
                          <span>Category: <span className="text-stone-300 capitalize">{sub.category}</span></span>
                          <span>Stock: <span className="text-stone-300">{sub.stockQuantity} pcs</span></span>
                          <span>Submitted: <span className="text-stone-300">{sub.submittedAt}</span></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
                      <div className="text-left md:text-right pr-4">
                        <span className="text-xs text-stone-400 font-mono block">Requested Price</span>
                        <span className="text-lg font-serif font-bold text-[#C9A227]">{sub.price.toLocaleString()} ETB</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(sub)}
                          className="bg-[#C9A227] hover:bg-white text-black font-bold text-xs font-mono px-4 py-2 uppercase tracking-wider transition-colors flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Publish
                        </button>
                        <button
                          onClick={() => handleReject(sub.id)}
                          className="bg-black hover:bg-red-950 text-red-400 border border-red-900/50 font-bold text-xs font-mono px-3 py-2 uppercase tracking-wider transition-colors flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-serif font-bold text-[#C9A227]">Recent Customer Orders</h3>
            <div className="space-y-3">
              {[
                { ref: 'HLS-98210', date: '2026-08-01', customer: 'Abeba Tesfaye', total: '38,750 ETB', gateway: 'Telebirr', status: 'Shipped', notes: 'Call upon arrival at Bole Atlas.' },
                { ref: 'HLS-98211', date: '2026-08-01', customer: 'Kifle Tadesse', total: '18,750 ETB', gateway: 'CBE', status: 'Processing', notes: 'Deliver after 5 PM.' },
                { ref: 'HLS-98212', date: '2026-07-31', customer: 'Bethlehem Girma', total: '29,250 ETB', gateway: 'Bank of Abyssinia', status: 'Delivered', notes: 'Gift wrapping included.' },
              ].map((ord) => (
                <div key={ord.ref} className="p-4 bg-stone-950 rounded-xl border border-stone-800 flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{ord.customer}</span>
                      <span className="text-stone-500 font-mono text-[11px]">({ord.ref})</span>
                    </div>
                    <p className="text-stone-400 text-[11px] mt-0.5">Gateway: {ord.gateway} | Date: {ord.date}</p>
                    {ord.notes && <p className="text-stone-400 text-[10px] italic mt-1">Note: "{ord.notes}"</p>}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[#C9A227]">{ord.total}</span>
                    <span className="px-2.5 py-1 rounded-full bg-stone-900 text-emerald-400 border border-emerald-900 text-[10px] font-bold">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Financial Payouts Tab */}
        {activeTab === 'payouts' && (
          <div className="bg-[#0A0A0A] border border-white/10 p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-serif font-bold italic text-[#C9A227] flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-[#C9A227]" /> የነጋዴዎች ክፍያ እና የኮሚሽን ቁጥጥር (Merchant Payouts)
                </h3>
                <p className="text-xs text-stone-400 font-mono mt-1">
                  ከሽያጭ የተቆረጠውን የባለቤቱን 10% ኮሚሽን አስቀርቶ ቀሪውን ለነጋዴው የባንክ/ቴሌብር አካውንት የሚለቀቅበት ቦርድ
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {payouts.map((p) => (
                <div key={p.id} className="bg-black p-5 border border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 hover:border-[#C9A227]/40 transition-colors">
                  <div>
                    <p className="font-serif text-base font-bold text-white italic">{p.vendorName}</p>
                    <p className="text-xs text-stone-400 font-mono mt-1">
                      Account: <span className="text-[#C9A227]">{p.bank}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-6 text-xs font-mono">
                    <div>
                      <span className="text-stone-500 block text-[10px] uppercase">ጠቅላላ ሽያጭ</span>
                      <span className="font-bold text-white">{p.totalSales.toLocaleString()} ETB</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px] uppercase">የባለቤት ኮሚሽን</span>
                      <span className="font-bold text-emerald-400">+{p.commission.toLocaleString()} ETB</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px] uppercase">ለነጋዴው የሚከፈል</span>
                      <span className="font-bold text-[#C9A227]">{p.netPayout.toLocaleString()} ETB</span>
                    </div>
                  </div>

                  <div>
                    {p.status === 'Pending' ? (
                      <button
                        onClick={() => handleReleasePayment(p.id)}
                        className="bg-[#C9A227] hover:bg-white text-black font-bold font-mono px-4 py-2 text-xs uppercase tracking-wider transition-colors"
                      >
                        ክፍያ አጽድቅ (Release Payout)
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold px-3 py-1.5 border border-emerald-900 bg-emerald-950/40">
                        <CheckCircle2 className="w-4 h-4" /> ተከፍሏል (Paid)
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* User Security & Owner Management Tab */}
        {activeTab === 'users' && (
          <AdminUsersList currentUserRole="OWNER" />
        )}

        {/* Add Product Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-stone-900 border border-[#C9A227]/40 rounded-2xl w-full max-w-lg p-6 space-y-4 text-white">
              <h3 className="text-lg font-serif font-bold text-[#C9A227]">Add New Product to Catalog</h3>
              <form onSubmit={handleAddProduct} className="space-y-3">
                <div>
                  <label className="block text-xs uppercase font-bold text-stone-300">Product Name</label>
                  <input
                    type="text"
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="e.g. Lalibela Silk Dress"
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-stone-300">Amharic Title</label>
                  <input
                    type="text"
                    value={newProduct.amharicName}
                    onChange={(e) => setNewProduct({ ...newProduct, amharicName: e.target.value })}
                    placeholder="የላሊበላ የሐር ቀሚስ"
                    className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase font-bold text-stone-300">Price (ETB)</label>
                    <input
                      type="number"
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                      className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-stone-300">Category</label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                      className="w-full bg-stone-950 border border-stone-800 rounded p-2 text-xs text-white"
                    >
                      <option value="women">Women</option>
                      <option value="men">Men</option>
                      <option value="kids">Kids</option>
                      <option value="wedding">Wedding</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 bg-stone-800 rounded text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#C9A227] text-black font-bold rounded text-xs"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
