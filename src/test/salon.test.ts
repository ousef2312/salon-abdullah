import { describe, expect, it } from 'vitest';
import { salon } from '@/lib/salon';
describe('Confirmed salon information', () => {
 it('opens every day from 11 AM through midnight', () => { expect(salon.hours).toEqual({ opens: 11, closes: 24, daily: true }); });
 it('connects to the confirmed WhatsApp number', () => { expect(salon.phone).toBe('+20 12 10287556'); expect(salon.links.whatsapp).toBe('https://wa.me/201210287556'); });
 it('uses the confirmed Instagram account', () => { expect(salon.links.instagram).toBe('https://www.instagram.com/abdullah.salon.1/'); });
 it('uses the confirmed TikTok account', () => { expect(salon.links.tiktok).toBe('https://www.tiktok.com/@abdullah.salon.1'); });
 it('uses the confirmed InstaPay destination', () => { expect(salon.links.instapay).toBe('https://ipn.eg/S/abdullahels123/instapay/8sDkzs'); });
});
