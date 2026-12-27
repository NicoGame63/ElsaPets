/* ===== Supabase 连接配置 =====
 * 请在 Supabase 控制台 -> Project Settings -> API 中获取以下两项并替换：
 *   1. SUPABASE_URL: 形如 https://xxxxxxxxxxxx.supabase.co
 *   2. SUPABASE_ANON_KEY: Project API keys 中的 anon / public key（注意：切勿填写 service_role key！）
 *
 * 如果你把 pets/ 图片素材和 assets/logo.svg 也上传到了 Supabase Storage 的公开 Bucket（默认名 elsa-assets），
 * 可以把 USE_SUPABASE_STORAGE 改为 true，网页会自动从 Supabase Storage 加载图片素材和 Logo。
 */
window.ELSA_CONFIG = {
  SUPABASE_URL: 'https://zwdveotzqwsepyknlgjp.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_8a4b-MqFgTkDN1f5oAJqxw_jaG18EnH',
  USE_SUPABASE_STORAGE: true,
  STORAGE_BUCKET: 'elsa-assets',
  // 如果没有配置 Supabase，默认显示提示，也可点击“本地离线预览”直接体验
  ALLOW_LOCAL_PREVIEW: false
};
