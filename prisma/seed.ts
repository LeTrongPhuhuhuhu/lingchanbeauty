import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Xóa dữ liệu cũ (nếu muốn chạy nhiều lần không lỗi)
  await prisma.service.deleteMany();

  const services = [
    {
      name: 'Khử thâm môi cao cấp',
      description: 'Môi tươi tắn, tự nhiên, không thâm, duy trì lớp son bền màu và mềm mịn.',
      price: 1500000,
      durationMinutes: 90,
      category: 'Phun xăm',
      imageUrl: '/service_lips.png',
    },
    {
      name: 'Chăm sóc da chuyên sâu',
      description: 'Căng bóng da chuẩn Hàn, cung cấp dưỡng chất làm trắng và mịn da.',
      price: 800000,
      durationMinutes: 60,
      category: 'Chăm sóc da',
      imageUrl: '/service_skincare.png',
    },
    {
      name: 'Filler môi & má',
      description: 'Cân chỉnh hài hoà, tạo độ căng mọng cho môi và đầy đặn cho khuôn mặt.',
      price: 3000000,
      durationMinutes: 45,
      category: 'Tiêm thẩm mỹ',
    },
    {
      name: 'Botox trẻ hoá',
      description: 'Làm mờ nếp nhăn, căng da, giúp làn da mềm mượt và tươi mới.',
      price: 2500000,
      durationMinutes: 30,
      category: 'Tiêm thẩm mỹ',
    },
    {
      name: 'Nối mi tự nhiên',
      description: 'Nối mi tự nhiên, sắc nét, tạo ánh nhìn cuốn hút.',
      price: 350000,
      durationMinutes: 60,
      category: 'Mi',
    },
  ];

  for (const s of services) {
    const service = await prisma.service.create({
      data: s,
    });
    console.log(`Created service with id: ${service.id}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
