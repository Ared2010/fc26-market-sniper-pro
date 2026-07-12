import { prisma } from '@/lib/prisma';

export const notificationRepository = {
  create(data: {
    userId: string;
    title: string;
    message: string;
    type: 'price_drop' | 'opportunity' | 'system';
    metadata?: Record<string, unknown>;
  }) {
    return prisma.notification.create({ data });
  },

  findByUser(userId: string, onlyUnread = false) {
    return prisma.notification.findMany({
      where: { userId, ...(onlyUnread ? { read: false } : {}) },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  },

  markAsRead(id: string) {
    return prisma.notification.update({ where: { id }, data: { read: true } });
  },
};
