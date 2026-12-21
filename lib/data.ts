import { supabase } from './supabase/client';
import type { Category, Product } from './types';

const SEL = '*, product_images(path, sort_order)';

export async function getTopCategories(): Promise<Category[]> {
  const { data } = await supabase.from('categories').select('*').is('parent_id', null).eq('is_active', true).order('sort_order');
  return (data ?? []) as Category[];
}

export async function getCategoryWithTree(slug: string) {
  const { data } = await supabase.from('categories').select('*').eq('is_active', true).order('sort_order');
  const all = (data ?? []) as Category[];
  const current = all.find(c => c.slug === slug);
  if (!current) return null;
  const ids = [current.id];
  for (let i = 0; i < ids.length; i++) all.filter(c => c.parent_id === ids[i]).forEach(c => ids.push(c.id));
  return { current, ids, children: all.filter(c => c.parent_id === current.id) };
}

export async function getProducts(o: {
  featured?: boolean; onSale?: boolean; limit?: number; q?: string;
  categoryIds?: string[]; sort?: string; available?: boolean;
}): Promise<Product[]> {
  let query = supabase.from('products').select(SEL).eq('is_published', true);
  if (o.featured) query = query.eq('is_featured', true);
  if (o.onSale) query = query.not('sale_price', 'is', null);
  if (o.q) query = query.ilike('name', `%${o.q.replace(/[%,]/g, ' ')}%`);
  if (o.categoryIds) query = query.in('category_id', o.categoryIds);
  if (o.available) query = query.eq('is_available', true);
  if (o.sort === 'price_asc') query = query.order('price', { ascending: true });
  else if (o.sort === 'price_desc') query = query.order('price', { ascending: false });
  else query = query.order('created_at', { ascending: false });
  if (o.limit) query = query.limit(o.limit);
  const { data } = await query;
  return (data ?? []) as Product[];
}

export async function getProduct(id: string) {
  const { data } = await supabase
    .from('products')
    .select('*, product_images(path, sort_order), product_specs(spec_key, spec_value, sort_order), categories(name, slug)')
    .eq('id', id).eq('is_published', true).maybeSingle();
  return data as any;
}
