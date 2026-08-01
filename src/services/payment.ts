// src/services/payment.ts

export interface PaymentData {
  amount: number;
  email?: string;
  first_name: string;
  phone_number: string;
  tx_ref: string;
}

export const initializeRealPayment = async (data: PaymentData) => {
  const envKey = (import.meta as unknown as { env?: { VITE_CHAPA_SECRET_KEY?: string } }).env?.VITE_CHAPA_SECRET_KEY;
  const secretKey = envKey || 'CHASECK_TEST-xxxxxxxxxxxxxxxxxxxx';
  
  try {
    const response = await fetch('https://api.chapa.co/v1/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: data.amount,
        currency: 'ETB',
        email: data.email || 'customer@helentraditional.com',
        first_name: data.first_name,
        phone_number: data.phone_number,
        tx_ref: data.tx_ref,
        callback_url: `${window.location.origin}/api/verify-payment`,
        return_url: `${window.location.origin}/?payment=success`,
        customization: {
          title: 'Helen Traditional Clothing',
          description: 'የሐበሻ ባህል አልባሳት ክፍያ',
        },
      }),
    });

    const resData = await response.json();
    if (resData.status === 'success' && resData.data?.checkout_url) {
      window.location.href = resData.data.checkout_url;
      return { success: true, url: resData.data.checkout_url };
    } else {
      console.warn('Chapa Gateway notice:', resData);
      return { success: false, message: resData.message || 'ለጊዜው በሙከራ ሞድ (Demo) ስራ ላይ ነው' };
    }
  } catch (error) {
    console.error('Payment Error:', error);
    return { success: false, message: 'ከክፍያ አቅራቢው ጋር መገናኘት አልተቻለም (Demo Gateway fallback activated)' };
  }
};
