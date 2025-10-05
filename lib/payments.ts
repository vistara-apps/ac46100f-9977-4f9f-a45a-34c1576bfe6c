import { MiniKit } from '@farcaster/miniapp-sdk'

// Payment configuration
export const PAYMENT_CONFIG = {
  UNLOCK_GALLERY: {
    amount: 0.25, // $0.25 in ETH
    currency: 'ETH'
  },
  SUBSCRIPTION_MONTHLY: {
    amount: 2.0, // $2.00 per month
    currency: 'ETH'
  }
}

// Gallery unlock payment
export async function unlockGallery(galleryId: string, userAddress: string): Promise<{ success: boolean; txHash?: string; error?: string }> {
  try {
    const payment = await MiniKit.pay({
      amount: PAYMENT_CONFIG.UNLOCK_GALLERY.amount,
      currency: PAYMENT_CONFIG.UNLOCK_GALLERY.currency,
      to: process.env.CONTRACT_ADDRESS || '', // Smart contract address
      data: `unlock:${galleryId}:${userAddress}` // Custom data for the transaction
    })

    if (payment.success) {
      return {
        success: true,
        txHash: payment.txHash
      }
    } else {
      return {
        success: false,
        error: payment.error || 'Payment failed'
      }
    }
  } catch (error) {
    console.error('Payment error:', error)
    return {
      success: false,
      error: 'Payment processing failed'
    }
  }
}

// Monthly subscription payment
export async function subscribeMonthly(userAddress: string): Promise<{ success: boolean; txHash?: string; error?: string }> {
  try {
    const payment = await MiniKit.pay({
      amount: PAYMENT_CONFIG.SUBSCRIPTION_MONTHLY.amount,
      currency: PAYMENT_CONFIG.SUBSCRIPTION_MONTHLY.currency,
      to: process.env.CONTRACT_ADDRESS || '', // Smart contract address
      data: `subscribe:${userAddress}` // Custom data for the transaction
    })

    if (payment.success) {
      return {
        success: true,
        txHash: payment.txHash
      }
    } else {
      return {
        success: false,
        error: payment.error || 'Subscription payment failed'
      }
    }
  } catch (error) {
    console.error('Subscription payment error:', error)
    return {
      success: false,
      error: 'Subscription processing failed'
    }
  }
}

// Check subscription status
export async function checkSubscription(userAddress: string): Promise<boolean> {
  try {
    // In a real implementation, this would query the smart contract
    // For now, we'll check our database
    const { prisma } = await import('./db')

    const user = await prisma.user.findUnique({
      where: { walletAddress: userAddress },
      select: { subscriptionStatus: true, subscriptionExpiry: true }
    })

    if (!user) return false

    if (user.subscriptionStatus === 'unlimited') {
      if (user.subscriptionExpiry && user.subscriptionExpiry > new Date()) {
        return true
      }
    }

    return false
  } catch (error) {
    console.error('Error checking subscription:', error)
    return false
  }
}

// Get user address from MiniKit
export async function getUserAddress(): Promise<string | null> {
  try {
    const { address } = await MiniKit.user.getAddress()
    return address
  } catch (error) {
    console.error('Error getting user address:', error)
    return null
  }
}

