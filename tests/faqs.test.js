import test from 'node:test'
import assert from 'node:assert/strict'
import {
  FAQS,
  FAQ_CATEGORIES,
  HOME_FAQS,
  filterFaqs,
  getFaqCategoryLabel,
} from '@/data/faqs'
import { DEMO_COUPONS, SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

test('FAQ data contains 6 featured homepage FAQs, 18-24 total FAQs, and all 6 categories', () => {
  assert.equal(HOME_FAQS.length, 6)
  assert.ok(FAQS.length >= 18 && FAQS.length <= 24)
  assert.equal(FAQ_CATEGORIES.length, 6)

  for (const cat of FAQ_CATEGORIES) {
    assert.ok(
      FAQS.some((faq) => faq.category === cat.id),
      `Missing FAQs for category ${cat.id}`,
    )
    assert.ok(getFaqCategoryLabel(cat.id))
  }
})

test('FAQ answers align with centralized shipping threshold and demo coupon config', () => {
  const shippingFaq = FAQS.find((f) => f.id === 'faq-shipping-threshold')
  assert.ok(shippingFaq.answer.includes(formatPrice(SHIPPING_POLICY.freeThreshold)))
  assert.ok(shippingFaq.answer.includes(formatPrice(SHIPPING_POLICY.standardRate)))

  const couponFaq = FAQS.find((f) => f.id === 'faq-orders-coupons')
  assert.ok(couponFaq.answer.includes(DEMO_COUPONS.ELORA10.code))
  assert.ok(couponFaq.answer.includes(DEMO_COUPONS.WELCOME15.code))
})

test('filterFaqs filters across questions, answers, and categories', () => {
  const shippingOnly = filterFaqs(FAQS, { category: 'shipping' })
  assert.ok(shippingOnly.length >= 3)
  assert.ok(shippingOnly.every((item) => item.category === 'shipping'))

  const byAnswer = filterFaqs(FAQS, { query: 'localStorage' })
  assert.ok(byAnswer.length >= 2)

  const byQuestion = filterFaqs(FAQS, { query: 'promo codes' })
  assert.equal(byQuestion.length, 1)
  assert.equal(byQuestion[0].id, 'faq-orders-coupons')

  const empty = filterFaqs(FAQS, { query: 'nonexistent-term-xyz' })
  assert.deepEqual(empty, [])
})
