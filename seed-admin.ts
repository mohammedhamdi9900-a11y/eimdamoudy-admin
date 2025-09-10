import 'dotenv/config'
import { prisma } from '../lib/db'
import argon2 from 'argon2'
async function main() {
  const email = 'admin@eimdamoudy.com'
  const pass = 'Admin@123456'
  const hash = await argon2.hash(pass)
  await prisma.user.upsert({
    where: { email },
    update: { role: 'admin', hash },
    create: { email, name: 'Admin', role: 'admin', hash }
  })
  await prisma.settings.upsert({ where: { id:1 }, update: {}, create: { id:1 } })
  console.log('Admin seeded:', email, pass)
}
main().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)})
