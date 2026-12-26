import { permissions, type Permission } from '@taxonomy/shared';

export const portalPermissions = [
  permissions.readOrders,
  permissions.readAnalytics,
  permissions.manageProducts,
  permissions.manageContent,
  permissions.manageAccounts,
] as const;

export function portalPaths(granted: readonly Permission[]) {
  const orders = granted.includes(permissions.readOrders);
  const analytics = granted.includes(permissions.readAnalytics);
  return [
    ...(analytics || orders ? ['/'] : []),
    ...(analytics ? ['/analytics'] : []),
    ...(orders ? ['/orders'] : []),
    ...(granted.includes(permissions.manageProducts) ? ['/products'] : []),
    ...(granted.includes(permissions.manageContent)
      ? ['/articles', '/media', '/pages', '/seo']
      : []),
    ...(granted.includes(permissions.manageAccounts) ? ['/accounts'] : []),
  ];
}
