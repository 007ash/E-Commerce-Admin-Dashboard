import express, { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { protect, adminOnly } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/stats', protect, adminOnly, async (req: Request, res: Response) => {
  try {
    const totalOrders = await prisma.order.count();
    
    const revenueAgg = await prisma.order.aggregate({
      _sum: { totalPrice: true },
    });
    const totalRevenue = revenueAgg._sum.totalPrice || 0;

    const totalProducts = await prisma.product.count();

    const topProducts = await prisma.product.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }, // Used as a surrogate for top selling unless real tracking is added
    });

    const salesGraphData = [
      { name: 'Jan', sales: 4000 },
      { name: 'Feb', sales: 3000 },
      { name: 'Mar', sales: 5000 },
      { name: 'Apr', sales: 2780 },
      { name: 'May', sales: 1890 },
      { name: 'Jun', sales: 2390 },
    ];

    res.json({
      totalOrders,
      totalRevenue,
      totalProducts,
      topProducts,
      salesGraphData
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
