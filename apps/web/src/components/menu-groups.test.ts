import { describe, expect, it } from 'vitest';
import { menuGroups } from './menu-groups';
const item = {
  id: 'about',
  title: 'Giới thiệu',
  path: '/gioi-thieu',
  parent: '',
  position: 2,
  category: 'Điều hướng',
  updated_at: '2026-12-01',
};
describe('Menu CMS', () => {
  it('bảo toàn vị trí và nhận diện trang cha theo tên hoặc đường dẫn', () => {
    const child = {
      ...item,
      id: 'contact',
      path: '/lien-he',
      title: 'Liên hệ',
      position: 1,
    };
    for (const parent of [item.path, item.title]) {
      const menu = menuGroups(
        [
          { ...child, parent },
          item,
          { ...item, id: 'home', path: '/', title: 'Trang chủ', position: 0 },
        ],
        'Điều hướng',
      );
      expect(menu.map((i) => i.href)).toEqual(['/', '/gioi-thieu']);
      expect(menu[1]?.children).toEqual([
        { href: '/lien-he', label: 'Liên hệ' },
      ]);
    }
  });
  it('tách footer, giữ trang khi trang cha chưa xuất bản', () => {
    expect(menuGroups([item], 'Footer')).toEqual([]);
    expect(
      menuGroups([{ ...item, parent: 'Không tìm thấy' }], 'Điều hướng')[0]
        ?.href,
    ).toBe(item.path);
  });
});
