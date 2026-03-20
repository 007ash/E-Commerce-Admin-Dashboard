import express, { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { protect, adminOnly } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/', protect, adminOnly, async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  try {
    const orders = await prisma.order.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        orderItems: {
          include: {
            product: true
          }
        }
      }
    });

    const total = await prisma.order.count();

    res.json({
      orders,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
     res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/status', protect, adminOnly, async (req: Request, res: Response) => {
  const { status } = req.body;
  try {
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating order' });
  }
});

export default router;
