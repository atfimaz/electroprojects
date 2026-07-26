import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ImagePlus, Loader2, X } from 'lucide-react';
import api from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const inputClass = 'w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500';

const emptyProduct = {
  name: '',
  slug: '',
  description: '',
  price: 0,
  category: 'Development Boards',
  stock: 10,
  featured: false,
  type: 'component',
  images: [],
};

export default function AdminProductsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [uploading, setUploading] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', 'admin'],
    queryFn: async () => {
      const { data } = await api.get('/products');
      return data.products;
    },
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyProduct);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      featured: product.featured,
      type: product.type,
      images: product.images || [],
    });
    setModalOpen(true);
  };

  const handleImageUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const uploaded = [];
      for (const file of files) {
        const data = new FormData();
        data.append('file', file);
        const { data: res } = await api.post('/site/media', data, {
          headers: { 'Content-Type': undefined },
        });
        if (res.url) uploaded.push(res.url);
      }
      setForm((prev) => ({ ...prev, images: [...(prev.images || []), ...uploaded] }));
      toast.success(uploaded.length > 1 ? 'Images uploaded' : 'Image uploaded');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to upload image');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const removeImage = (url) => {
    setForm((prev) => ({ ...prev, images: (prev.images || []).filter((img) => img !== url) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editing) {
        await api.put(`/products/${editing._id}`, form);
        toast.success('Product updated');
      } else {
        const slug = form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await api.post('/products', { ...form, slug });
        toast.success('Product created');
      }
      setModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['products'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      queryClient.invalidateQueries({ queryKey: ['products'] });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete product');
    }
  };

  return (
    <DashboardLayout title='Manage products' description='Create, edit, and remove marketplace products.'>
      <div className='flex justify-end'>
        <button type='button' onClick={openCreate} className='rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white'>
          Add product
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState title='No products' description='Add your first product to the marketplace.' />
      ) : (
        <div className='space-y-4'>
          {products.map((product) => (
            <div key={product._id} className='flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900'>
              <div className='flex items-center gap-4'>
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt={product.name} className='h-16 w-16 shrink-0 rounded-2xl border border-slate-200 object-cover dark:border-slate-700' />
                ) : (
                  <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-slate-300 text-slate-400 dark:border-slate-700'>
                    <ImagePlus className='h-5 w-5' />
                  </div>
                )}
                <div>
                  <p className='text-sm text-slate-500'>{product.category} • Stock: {product.stock}</p>
                  <h3 className='mt-1 text-lg font-semibold text-slate-900 dark:text-white'>{product.name}</h3>
                  <p className='mt-1 text-sm text-slate-600 dark:text-slate-400'>{product.description}</p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='font-semibold text-slate-900 dark:text-white'>₹{product.price}</span>
                <Link to={`/product/${product.slug}`} className='rounded-full border border-slate-300 px-4 py-2 text-sm dark:border-slate-700'>View</Link>
                <button type='button' onClick={() => openEdit(product)} className='rounded-full bg-slate-100 px-4 py-2 text-sm dark:bg-slate-800'>Edit</button>
                <button type='button' onClick={() => handleDelete(product._id)} className='rounded-full bg-rose-100 px-4 py-2 text-sm text-rose-600'>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit product' : 'Create product'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className='space-y-5'>
          <div>
            <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Name</label>
            <input className={inputClass} placeholder='e.g. ESP32 Dev Kit Pro' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Slug <span className='font-normal text-slate-400'>(optional)</span></label>
            <input className={inputClass} placeholder='auto-generated from name' value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
          <div>
            <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Description</label>
            <textarea className={`${inputClass} min-h-24 resize-y`} placeholder='Short description shown on the shop' value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
          <div className='grid gap-4 sm:grid-cols-2'>
            <div>
              <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Price (₹)</label>
              <input type='number' min='0' step='0.01' className={inputClass} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            </div>
            <div>
              <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Stock</label>
              <input type='number' min='0' className={inputClass} value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Category</label>
            <input className={inputClass} placeholder='e.g. Development Boards' value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>

          <div>
            <label className='mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200'>Product images</label>
            {form.images?.length ? (
              <div className='mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4'>
                {form.images.map((img) => (
                  <div key={img} className='group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700'>
                    <img src={img} alt='Product' className='h-full w-full object-cover' />
                    <button
                      type='button'
                      onClick={() => removeImage(img)}
                      className='absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1 text-white opacity-0 transition group-hover:opacity-100'
                      aria-label='Remove image'
                    >
                      <X className='h-3.5 w-3.5' />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
            <label className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800 ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
              {uploading ? <Loader2 className='h-4 w-4 animate-spin' /> : <ImagePlus className='h-4 w-4' />}
              {uploading ? 'Uploading…' : 'Upload image(s)'}
              <input type='file' accept='image/*' multiple className='hidden' onChange={handleImageUpload} disabled={uploading} />
            </label>
          </div>

          <label className='flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200'>
            <input type='checkbox' className='h-4 w-4 rounded accent-blue-600' checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured product
          </label>

          <div className='flex gap-3 border-t border-slate-200 pt-4 dark:border-slate-800'>
            <button type='button' onClick={() => setModalOpen(false)} className='flex-1 rounded-full border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'>
              Cancel
            </button>
            <button type='submit' disabled={uploading} className='flex-1 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60'>
              {editing ? 'Save changes' : 'Create product'}
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
