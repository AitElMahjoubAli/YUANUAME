import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, address, city, items, total, discount, promoCode } = body;

    // Validation
    if (!name || !phone || !address || !city || !items) {
      return NextResponse.json(
        { error: 'Informations de livraison incomplètes' },
        { status: 400 }
      );
    }

    const userId = request.cookies.get('userId')?.value;
    const finalTotal = total * (1 - discount / 100);

    // Create order
    const order = await db.order.create({
      data: {
        userId,
        name,
        phone,
        address,
        city,
        total,
        discount,
        finalTotal,
        items: JSON.stringify(items),
        status: 'pending'
      }
    });

    // Update user info if logged in
    if (userId) {
      await db.user.update({
        where: { id: userId },
        data: {
          phone: phone || undefined,
          address: address || undefined,
          city: city || undefined
        }
      });
    }

    return NextResponse.json(
      { message: 'Commande créée avec succès', order },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création de la commande' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get('userId')?.value;

    if (!userId) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      );
    }

    const orders = await db.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des commandes' },
      { status: 500 }
    );
  }
}
