// 首页公共缓存清理
// 注意：Cache API 的 delete 只影响当前 PoP，其他边缘节点仍靠 Cache-Control TTL 过期
export async function purgeHomeCache(c: any): Promise<void> {
  try {
    const cache = (globalThis as any).caches?.default;
    if (!cache) return;
    const req = new Request(new URL('/', c.req.url).toString(), { method: 'GET' });
    await cache.delete(req);
  } catch {}
}
