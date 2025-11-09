import { prisma } from './prisma'
import { v4 as uuidv4 } from 'uuid'

export async function generateDownloadToken(
  userId: string,
  orderId: string,
  productId: string,
  expirationHours: number = 48
): Promise<string> {
  const token = uuidv4()
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + expirationHours)

  await prisma.download.create({
    data: {
      userId,
      orderId,
      productId,
      downloadToken: token,
      expiresAt,
      maxDownloads: 5,
    },
  })

  return token
}

export async function validateDownloadToken(token: string) {
  const download = await prisma.download.findUnique({
    where: { downloadToken: token },
    include: {
      order: {
        include: {
          items: true,
        },
      },
    },
  })

  if (!download) {
    return { valid: false, error: 'Invalid download token' }
  }

  if (download.expiresAt < new Date()) {
    return { valid: false, error: 'Download link has expired' }
  }

  if (download.downloadCount >= download.maxDownloads) {
    return { valid: false, error: 'Maximum download limit reached' }
  }

  return { valid: true, download }
}

export async function incrementDownloadCount(token: string) {
  await prisma.download.update({
    where: { downloadToken: token },
    data: {
      downloadCount: {
        increment: 1,
      },
    },
  })
}
