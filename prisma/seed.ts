import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Create a default test user
  const user = await prisma.user.upsert({
    where: { email: 'subject_001@vitreous.local' },
    update: {},
    create: {
      email: 'subject_001@vitreous.local',
      name: 'Test Subject Alpha',
      sessions: {
        create: {
          device: 'MacBook Pro / Chrome',
          ipAddress: '127.0.0.1',
          analyses: {
            create: {
              overallScore: 84,
              status: 'COMPLETED',
              bodyMetrics: {
                create: {
                  height: 182,
                  weight: 78,
                  bmi: 23.5,
                  age: 32,
                  sex: 'Male',
                  restingHr: 62
                }
              },
              lifestyleMetrics: {
                create: {
                  sleep: 6.5,
                  water: '1-2L',
                  exercise: '1–2x/week',
                  stress: 6,
                  screentime: 8,
                  dietType: 'Mixed',
                  meals: '3+ meals',
                  lateeating: 'Rarely'
                }
              },
              riskSignals: {
                create: {
                  smoking: 'Former',
                  alcohol: 'Social',
                  meds: 'No',
                  familyHistory: ['Heart Disease', 'Type 2 Diabetes'],
                  currentConds: []
                }
              },
              diseaseRisks: {
                create: [
                  {
                    diseaseName: 'heart',
                    riskPercent: 18,
                    riskLevel: 'Low',
                    description: 'Heart disease risk considering cardiovascular factors and lifestyle'
                  },
                  {
                    diseaseName: 'diabetes',
                    riskPercent: 42,
                    riskLevel: 'Moderate',
                    description: 'Diabetes risk based on family history, BMI, lifestyle, and dietary habits'
                  }
                ]
              }
            }
          }
        }
      }
    }
  });

  console.log(`Seeding finished. User: ${user.email}`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
