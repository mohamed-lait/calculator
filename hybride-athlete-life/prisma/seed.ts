import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('HybrideAdmin2024!', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@hybrideathlete.com' },
    update: {},
    create: {
      email: 'admin@hybrideathlete.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin',
    },
  })
  console.log('✅ Admin user created:', admin.email)

  // Product 1: 12-Week Hybrid Strength & Endurance Program
  const product1 = await prisma.product.upsert({
    where: { slug: '12-week-hybrid-strength-endurance' },
    update: {},
    create: {
      slug: '12-week-hybrid-strength-endurance',
      title: '12-Week Hybrid Strength & Endurance Program',
      shortDescription: 'Build strength and endurance simultaneously with this comprehensive 12-week training system.',
      description: `Transform your athletic performance with our flagship 12-Week Hybrid Strength & Endurance Program. This comprehensive training system is designed for athletes who refuse to choose between being strong and having endless endurance.

**What Makes This Program Different:**
Our unique periodization approach allows you to build maximum strength while simultaneously improving your cardiovascular capacity. No more choosing between the barbell and the track—this program gives you both.

**Program Structure:**
- Weeks 1-4: Foundation Phase (Building base strength and aerobic capacity)
- Weeks 5-8: Development Phase (Increasing intensity and volume)
- Weeks 9-12: Peak Phase (Maximum performance and testing)

**Training Schedule:**
- 5 training days per week
- 60-90 minutes per session
- Perfect balance of strength and conditioning work
- Built-in recovery protocols

**Who This Is For:**
- CrossFit athletes looking to improve their weaknesses
- Endurance athletes wanting to add strength
- Powerlifters/weightlifters wanting better conditioning
- Military/LEO/First responders
- Anyone pursuing complete athletic development`,
      price: 79.00,
      compareAtPrice: 129.00,
      type: 'course',
      goal: 'hybrid',
      duration: '12 weeks',
      thumbnail: '/images/hybride-hero-athlete.jpeg',
      images: JSON.stringify(['/images/hybride-hero-athlete.jpeg']),
      previewVideo: 'https://example.com/preview-video.mp4',
      previewPdf: '/downloads/sample-week-1.pdf',
      sampleDownload: '/downloads/free-sample-program.pdf',
      whatsIncluded: JSON.stringify([
        '12 weeks of detailed training programming',
        '36 HD video lessons (60+ hours of content)',
        'Comprehensive PDF workbook (150+ pages)',
        'Training calendar with daily workouts',
        'Exercise demonstration videos',
        'Nutrition guidelines and meal timing strategies',
        'Recovery protocols and mobility work',
        'Progress tracking spreadsheets',
        'Private community access',
        'Email support from coaches',
        'Lifetime access to all materials',
        'Free updates and new content'
      ]),
      benefits: JSON.stringify([
        'Increase your squat, bench, and deadlift by 15-25%',
        'Improve your 5K time while gaining muscle',
        'Build work capacity that translates to any sport',
        'Learn proper periodization and programming',
        'Reduce injury risk with built-in mobility work'
      ]),
      requirements: 'Access to a barbell, weights, pull-up bar, and space to run or row. Intermediate fitness level recommended.',
      faqs: JSON.stringify([
        {
          question: 'What equipment do I need?',
          answer: 'You\'ll need access to a barbell, weights (up to 1.5x bodyweight recommended), pull-up bar, and either a rower, assault bike, or space to run. A gym membership or well-equipped home gym works perfectly.'
        },
        {
          question: 'What fitness level is required?',
          answer: 'This program is designed for intermediate to advanced athletes. You should be comfortable with basic barbell movements (squat, deadlift, press) and have a baseline of cardiovascular fitness (able to run 2-3 miles).'
        },
        {
          question: 'Can I do this program if I\'m training for a specific event?',
          answer: 'Yes! Many athletes use this as their off-season or general preparation phase. However, if you\'re within 8 weeks of a competition, we recommend sport-specific training instead.'
        },
        {
          question: 'How long are the workouts?',
          answer: 'Most training sessions are 60-90 minutes including warm-up and cool-down. Some conditioning-focused days may be shorter (45 minutes).'
        },
        {
          question: 'What if I miss a workout?',
          answer: 'The program includes guidance on how to handle missed sessions. Generally, you\'ll continue with the next scheduled workout rather than trying to make up missed days.'
        }
      ]),
      tags: JSON.stringify(['hybrid training', 'strength', 'endurance', 'conditioning', 'programming']),
      featured: true,
      active: true,
      rating: 4.9,
      reviewCount: 247,
      downloadCount: 1834,
    },
  })
  console.log('✅ Product 1 created:', product1.title)

  // Product 2: Performance Nutrition for Hybrids
  const product2 = await prisma.product.upsert({
    where: { slug: 'performance-nutrition-for-hybrids' },
    update: {},
    create: {
      slug: 'performance-nutrition-for-hybrids',
      title: 'Performance Nutrition for Hybrids',
      shortDescription: 'Complete nutrition guide with macro calculator and meal plans optimized for hybrid athletes.',
      description: `Fuel your hybrid training with our comprehensive Performance Nutrition Guide. Learn exactly how to eat to support both strength gains and endurance performance.

**What You'll Learn:**
- How to calculate your exact macro needs for hybrid training
- Nutrient timing strategies for optimal performance
- Pre and post-workout nutrition protocols
- How to fuel long training sessions without bonking
- Supplement recommendations (what works, what doesn't)
- Meal prep strategies for busy athletes

**Included Tools:**
- Interactive macro calculator (Excel/Google Sheets)
- 4-week sample meal plan with 50+ recipes
- Restaurant eating guide
- Travel nutrition strategies
- Supplement timing guide

**Perfect For:**
- Athletes struggling to fuel their training properly
- Those who feel tired or depleted during workouts
- Anyone wanting to optimize body composition
- Hybrid athletes confused about carb intake
- People who want simple, practical nutrition advice`,
      price: 29.00,
      compareAtPrice: 49.00,
      type: 'ebook',
      goal: 'hybrid',
      duration: 'Self-paced',
      thumbnail: '/images/hybride-hero-athlete.jpeg',
      images: JSON.stringify(['/images/hybride-hero-athlete.jpeg']),
      previewPdf: '/downloads/nutrition-sample.pdf',
      sampleDownload: '/downloads/free-macro-calculator.xlsx',
      whatsIncluded: JSON.stringify([
        '80-page comprehensive PDF guide',
        'Interactive macro calculator (Excel + Google Sheets)',
        '4-week sample meal plan',
        '50+ athlete-friendly recipes',
        'Restaurant and travel eating guide',
        'Supplement guide and recommendations',
        'Meal prep templates',
        'Shopping lists',
        'Lifetime access and updates'
      ]),
      benefits: JSON.stringify([
        'Optimize your body composition while training hard',
        'Eliminate energy crashes during workouts',
        'Learn to fuel for both strength and endurance',
        'Save time with simple meal prep strategies',
        'Stop guessing and start eating with purpose'
      ]),
      requirements: 'None - suitable for all levels. Basic kitchen equipment helpful for recipes.',
      faqs: JSON.stringify([
        {
          question: 'Is this a diet plan?',
          answer: 'No, this is an education-based nutrition guide that teaches you how to calculate and adjust your own nutrition based on your training. We provide sample meal plans, but the focus is on teaching you the principles.'
        },
        {
          question: 'Do I need to count macros?',
          answer: 'We teach macro counting as a tool, but also provide portion-based and intuitive eating strategies. You choose the approach that works best for you.'
        },
        {
          question: 'Are the recipes complicated?',
          answer: 'No! All recipes are designed for athletes with limited time. Most take 30 minutes or less and use common ingredients.'
        },
        {
          question: 'What if I have dietary restrictions?',
          answer: 'The guide includes modifications for vegetarian, vegan, gluten-free, and dairy-free diets. The principles apply regardless of your dietary preferences.'
        }
      ]),
      tags: JSON.stringify(['nutrition', 'meal plans', 'macros', 'performance', 'recovery']),
      featured: true,
      active: true,
      rating: 4.8,
      reviewCount: 189,
      downloadCount: 2156,
    },
  })
  console.log('✅ Product 2 created:', product2.title)

  // Product 3: Mobility & Recovery Mini-Course
  const product3 = await prisma.product.upsert({
    where: { slug: 'mobility-recovery-mini-course' },
    update: {},
    create: {
      slug: 'mobility-recovery-mini-course',
      title: 'Mobility & Recovery Mini-Course',
      shortDescription: 'Short video course with printable routines to improve mobility and accelerate recovery.',
      description: `Stop letting tight hips, stiff shoulders, and poor mobility limit your performance. This mini-course teaches you the exact mobility and recovery protocols used by elite hybrid athletes.

**Course Content:**
- 8 video lessons (2 hours total)
- Daily mobility routine (15 minutes)
- Pre-workout warm-up protocol
- Post-workout recovery routine
- Targeted mobility for common problem areas
- Foam rolling and self-massage techniques
- Breathing and nervous system regulation

**What Makes This Different:**
We don't waste your time with random stretches. Every movement is selected specifically to improve positions needed for hybrid training—deep squats, overhead pressing, running mechanics, and more.

**Course Modules:**
1. Mobility Fundamentals (Why it matters for hybrid athletes)
2. Daily Mobility Routine (15-minute follow-along)
3. Hip Mobility & Lower Body
4. Shoulder Mobility & Upper Body
5. Spine & Core Mobility
6. Pre-Workout Warm-Up Protocol
7. Post-Workout Recovery Routine
8. Troubleshooting Common Issues

**Bonus Materials:**
- Printable routine cards
- Mobility assessment checklist
- Equipment recommendations
- Progression guidelines`,
      price: 19.00,
      compareAtPrice: 39.00,
      type: 'course',
      goal: 'recovery',
      duration: '2 hours',
      thumbnail: '/images/hybride-hero-athlete.jpeg',
      images: JSON.stringify(['/images/hybride-hero-athlete.jpeg']),
      previewVideo: 'https://example.com/mobility-preview.mp4',
      sampleDownload: '/downloads/free-mobility-routine.pdf',
      whatsIncluded: JSON.stringify([
        '8 HD video lessons (2 hours)',
        'Follow-along daily routine video',
        'Printable routine cards (PDF)',
        'Mobility assessment guide',
        'Equipment recommendations',
        'Lifetime access',
        'Mobile-friendly viewing'
      ]),
      benefits: JSON.stringify([
        'Improve squat depth and overhead position',
        'Reduce injury risk and joint pain',
        'Recover faster between training sessions',
        'Move better in all your workouts',
        'Spend just 15 minutes per day'
      ]),
      requirements: 'Minimal equipment needed - foam roller and resistance band recommended but not required.',
      faqs: JSON.stringify([
        {
          question: 'How long are the routines?',
          answer: 'The daily mobility routine is 15 minutes. Pre-workout warm-ups are 10 minutes. Post-workout recovery is 10-15 minutes. All designed to fit into your existing training schedule.'
        },
        {
          question: 'Do I need special equipment?',
          answer: 'A foam roller and resistance band are helpful but not required. We show modifications using household items.'
        },
        {
          question: 'Is this suitable for beginners?',
          answer: 'Yes! All movements include beginner modifications. If you can move, you can do this program.'
        },
        {
          question: 'How is this different from yoga or stretching?',
          answer: 'This is specifically designed for hybrid athletes and the positions you need for training. It\'s more targeted and time-efficient than general flexibility work.'
        }
      ]),
      tags: JSON.stringify(['mobility', 'recovery', 'flexibility', 'injury prevention', 'warm-up']),
      featured: true,
      active: true,
      rating: 4.9,
      reviewCount: 156,
      downloadCount: 1432,
    },
  })
  console.log('✅ Product 3 created:', product3.title)

  // Create sample testimonials
  const testimonials = await prisma.testimonial.createMany({
    data: [
      {
        productId: product1.id,
        name: 'Marcus Johnson',
        role: 'CrossFit Athlete',
        content: 'This program completely changed how I approach training. I added 40lbs to my back squat while also improving my 5K time by 2 minutes.',
        result: '+40lbs squat, -2min 5K',
        rating: 5.0,
        featured: true,
        approved: true,
      },
      {
        productId: product1.id,
        name: 'Sarah Mitchell',
        role: 'Endurance Runner',
        content: 'As a runner, I was always weak in the gym. This program helped me build real strength without sacrificing my running performance.',
        result: '+25% strength gains',
        rating: 5.0,
        featured: true,
        approved: true,
      },
      {
        productId: product2.id,
        name: 'David Chen',
        role: 'Hybrid Athlete',
        content: 'Finally, a nutrition guide that makes sense for hybrid training. No more bonking during long workouts!',
        result: 'Better energy & recovery',
        rating: 5.0,
        featured: true,
        approved: true,
      },
    ],
  })
  console.log('✅ Testimonials created')

  // Create discount codes
  const discountCodes = await prisma.discountCode.createMany({
    data: [
      {
        code: 'HYBRID20',
        type: 'percentage',
        value: 20,
        maxUses: 100,
        active: true,
      },
      {
        code: 'WELCOME10',
        type: 'percentage',
        value: 10,
        maxUses: 1000,
        active: true,
      },
    ],
  })
  console.log('✅ Discount codes created')

  console.log('🎉 Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
