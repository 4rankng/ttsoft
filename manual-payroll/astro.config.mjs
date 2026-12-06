// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Payroll manual (/guides/paysub) — same Starlight pattern as the TransTing
// manual in manual-starlight/ (/guides/ttransport). Content mirrors the Payroll
// KB kept in the private Folio wiki (book.tingting.vip, space "paysub"); this
// site is the public static publish. build.format 'file' emits index.html /
// <slug>.html files that nginx try_files resolves extensionless.
// Legacy /guides/payroll URLs 301 to /guides/paysub (deploy/nginx.conf).
export default defineConfig({
  site: 'https://tingtingsoft.vn',
  base: '/guides/paysub',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    starlight({
      title: 'Ting Ting Soft',
      description:
        'Hướng dẫn sử dụng Payroll cho vai trò Quản lý và Kế toán: dự án, bảng lương, nhân viên, chấm công, đối soát chuyển khoản, sổ cái và sao kê.',
      logo: { src: './src/assets/brand-logo.png', alt: 'Ting Ting Soft' },
      favicon: 'favicon.png',
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/500.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        './src/styles/tokens.css',
        './src/styles/chrome.css',
        './src/styles/content.css',
        './src/styles/landing.css',
      ],
      locales: {
        root: {
          lang: 'vi',
          label: 'Tiếng Việt',
        },
      },
      social: [
        { label: 'Zalo 0914 827 988', icon: 'comment', href: 'https://zalo.me/0914827988' },
        { label: 'Messenger', icon: 'comment-alt', href: 'https://m.me/tingtingsoft' },
      ],
      components: {
        Pagination: './src/components/Pagination.astro',
      },
      sidebar: [
        { label: 'Trang chủ', slug: '' },
        {
          label: 'Quản lý',
          items: [
            'quan-ly',
            'dang-nhap-tong-quan-quy-trinh',
            'tao-du-an',
            'tao-bang-luong',
            'tao-nhan-vien',
            'them-nhan-vien-vao-du-an',
            'nhap-bang-cham-cong',
          ],
        },
        {
          label: 'Kế toán',
          items: [
            'ke-toan',
            'ke-toan-tong-quan-phi',
            'ke-toan-bang-cong-chuyen-khoan',
            'ke-toan-so-cai-sao-ke',
            'ke-toan-lich-su-tra-luong',
            'ke-toan-du-an-nhan-vien',
          ],
        },
        {
          label: 'Kiến thức chung',
          items: [
            'vai-tro-phan-quyen',
            'tong-quan-nen-tang',
            'doi-soat-chuyen-khoan',
            'so-cai',
            'sao-ke-luong-thang',
            'lich-su-tra-luong',
          ],
        },
      ],
    }),
  ],
});
