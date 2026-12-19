import { describe, expect, it } from 'vitest';
import { loginInputSchema, registerInputSchema } from './schemas';

describe('auth input schemas', () => {
  it('accepts valid login credentials', () => {
    const result = loginInputSchema.safeParse({
      email: 'khachhang@fuwa3e.vn',
      password: 'password123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects malformed email or short password on login', () => {
    expect(
      loginInputSchema.safeParse({ email: 'not-an-email', password: '123456' })
        .success,
    ).toBe(false);
    expect(
      loginInputSchema.safeParse({ email: 'a@b.vn', password: '123' }).success,
    ).toBe(false);
  });

  it('validates registration fields including Vietnamese phone format', () => {
    expect(
      registerInputSchema.safeParse({
        fullName: 'Nguyễn Minh Anh',
        phone: '0912345678',
        email: 'minhanh@fuwa3e.vn',
        password: 'password123',
      }).success,
    ).toBe(true);

    expect(
      registerInputSchema.safeParse({
        fullName: 'A',
        phone: '123',
        email: 'minhanh@fuwa3e.vn',
        password: 'password123',
      }).success,
    ).toBe(false);
  });
});
