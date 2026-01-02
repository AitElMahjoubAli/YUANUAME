import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json(
        { error: 'Code promo requis' },
        { status: 400 }
      );
    }

    const promo = await db.promoCode.findUnique({
      where: { code: code.toUpperCase() }
    });

    if (!promo || !promo.isActive) {
      return NextResponse.json(
        { error: 'Code promotionnel invalide' },
        { status: 400 }
      );
    }

    // Check if promo is still valid
    if (promo.validUntil && new Date(promo.validUntil) < new Date()) {
      return NextResponse.json(
        { error: 'Ce code promotionnel a expiré' },
        { status: 400 }
      );
    }

    // Check if promo is not from the future
    if (new Date(promo.validFrom) > new Date()) {
      return NextResponse.json(
        { error: 'Ce code promotionnel n\'est pas encore valide' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Code promotionnel valide', discount: promo.discount },
      { status: 200 }
    );
  } catch (error) {
    console.error('Validate promo error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la validation du code promo' },
      { status: 500 }
    );
  }
}
