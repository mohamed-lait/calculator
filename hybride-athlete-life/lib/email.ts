import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function sendWelcomeEmail(email: string, name: string) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #00FF7F;">Welcome to Hybride Athlete Life!</h1>
      <p>Hi ${name},</p>
      <p>Welcome to the Hybride Athlete community! We're excited to have you on board.</p>
      <p>You're now part of a community of athletes who train smart and train hard.</p>
      <p><strong>What's next?</strong></p>
      <ul>
        <li>Explore our training programs and courses</li>
        <li>Download your free resources</li>
        <li>Join our community discussions</li>
      </ul>
      <p>Ready to unleash your hybrid potential?</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/shop" style="display: inline-block; background: #00FF7F; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Browse Programs</a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        Hybride Athlete Life<br/>
        Train Smart. Train Hard.
      </p>
    </div>
  `

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: 'Welcome to Hybride Athlete Life!',
    html,
  })
}

export async function sendProductDeliveryEmail(
  email: string,
  name: string,
  productTitle: string,
  downloadToken: string
) {
  const downloadUrl = `${process.env.NEXT_PUBLIC_APP_URL}/download/${downloadToken}`
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #00FF7F;">Your Purchase is Ready!</h1>
      <p>Hi ${name},</p>
      <p>Thank you for your purchase! Your digital product is ready to download.</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">${productTitle}</h2>
        <p><strong>Download Instructions:</strong></p>
        <ul>
          <li>Click the button below to access your files</li>
          <li>This link expires in 48 hours</li>
          <li>You can download up to 5 times</li>
        </ul>
      </div>
      <a href="${downloadUrl}" style="display: inline-block; background: #00FF7F; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Download Now</a>
      <p style="margin-top: 30px;">Need help? Reply to this email or visit our support page.</p>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        Hybride Athlete Life<br/>
        Train Smart. Train Hard.
      </p>
    </div>
  `

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: `Your ${productTitle} is Ready!`,
    html,
  })
}

export async function sendUpsellEmail(
  email: string,
  name: string,
  purchasedProduct: string,
  recommendedProduct: string,
  recommendedProductUrl: string
) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #00FF7F;">Take Your Training Further</h1>
      <p>Hi ${name},</p>
      <p>We hope you're enjoying ${purchasedProduct}!</p>
      <p>Based on your purchase, we think you'll love <strong>${recommendedProduct}</strong>.</p>
      <p>This program complements what you're already doing and will help you:</p>
      <ul>
        <li>Maximize your hybrid training results</li>
        <li>Avoid common plateaus</li>
        <li>Build a complete athletic foundation</li>
      </ul>
      <p><strong>Special offer: Get 20% off with code HYBRID20</strong></p>
      <a href="${recommendedProductUrl}" style="display: inline-block; background: #00FF7F; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">View Program</a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        Hybride Athlete Life<br/>
        Train Smart. Train Hard.
      </p>
    </div>
  `

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: `Recommended for You: ${recommendedProduct}`,
    html,
  })
}

export async function sendAbandonedCartEmail(email: string, cartItems: any[]) {
  const itemsList = cartItems.map(item => `<li>${item.title} - $${item.price}</li>`).join('')
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #00FF7F;">You Left Something Behind</h1>
      <p>Hi there,</p>
      <p>We noticed you didn't complete your purchase. Your cart is waiting for you:</p>
      <ul style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
        ${itemsList}
      </ul>
      <p><strong>Complete your purchase now and start training today!</strong></p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/cart" style="display: inline-block; background: #00FF7F; color: #000; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Complete Purchase</a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        Hybride Athlete Life<br/>
        Train Smart. Train Hard.
      </p>
    </div>
  `

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: 'Complete Your Purchase - Your Cart is Waiting',
    html,
  })
}
