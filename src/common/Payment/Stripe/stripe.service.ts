import { BadRequestException, Injectable } from '@nestjs/common';
import { Request } from 'express';
import Stripe from 'stripe';
@Injectable()
export class StripeServices {
  private readonly stripe = new Stripe(process.env.SECRET_KEY_STRIPE as string);
  private readonly endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  async checkOut({ line_items, customer_email, metadata, discounts }) {
    const session = await this.stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      success_url: 'https://www.facebook.com/',
      cancel_url: 'https://www.npmjs.com/package//stripe?activeTab=versions',
      metadata,
      line_items,
      customer_email,
      discounts
    });
   
    return session;
  }
webhook(req: Request) {
  const signature = req.headers['stripe-signature'];

  if (!signature) {
    throw new Error('Missing Stripe Signature');
  }

  const event = this.stripe.webhooks.constructEvent(
    req['rawBody'] as Buffer,
    signature,
    this.endpointSecret!,
  );

  return event.data.object;
}

  async createCoupon(
    params: Stripe.CouponCreateParams,
  ): Promise<Stripe.Response<Stripe.Coupon>> {
    const coupon = await this.stripe.coupons.create(params);
    return coupon;
  }

  async createPaymentIntent(
    amount: number,
    currency: string = 'egp',
  ): Promise<Stripe.Response<Stripe.PaymentIntent>> {
    const paymentMethod = await this.createPaymentMethod();
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: amount * 100,
      currency,
      
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: 'never',
      },
      payment_method: paymentMethod.id,
    });
    console.log(paymentIntent.status);
    return paymentIntent;
  }

  async createPaymentMethod(
    token: string = 'tok_visa',
  ): Promise<Stripe.Response<Stripe.PaymentMethod>> {
    const paymentMethod = await this.stripe.paymentMethods.create({
      type: 'card',
      card: { token },
    });
    return paymentMethod;
  }

  async retrievePaymentIntent(
    id: string,
  ): Promise<Stripe.Response<Stripe.PaymentIntent>> {
    const paymentMethod = await this.stripe.paymentIntents.retrieve(id);
    return paymentMethod;
  }

  async confirmPaymentIntent(id: string):Promise<Stripe.Response<Stripe.PaymentIntent>> {
    const intent = await this.retrievePaymentIntent(id);
     if (!intent) {
      throw new BadRequestException('Invalid-intent');
    }
    const paymentIntent = await this.stripe.paymentIntents.confirm(
      intent.id,
      {
        payment_method: 'pm_card_visa',
      },
    );
    console.log(paymentIntent);
    if(paymentIntent.status !='succeeded'){
    throw new BadRequestException('Fail To Confirm Payment')
    }
   return paymentIntent
  }
}
