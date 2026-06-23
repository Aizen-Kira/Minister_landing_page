import { prisma } from './prisma';

export async function generateAppointmentId() {
  const year = new Date().getFullYear();
  const prefix = `APT-${year}-`;
  
  let nextval: number;
  try {
    const result = await prisma.$queryRawUnsafe<{ nextval: string }[]>(
      "SELECT nextval('appointment_id_seq')::text as nextval"
    );
    nextval = parseInt(result[0].nextval, 10);
  } catch (error) {
    // If the sequence does not exist (new database/migration), create it and fetch next value
    try {
      await prisma.$executeRawUnsafe(
        "CREATE SEQUENCE IF NOT EXISTS appointment_id_seq START WITH 1;"
      );
      const result = await prisma.$queryRawUnsafe<{ nextval: string }[]>(
        "SELECT nextval('appointment_id_seq')::text as nextval"
      );
      nextval = parseInt(result[0].nextval, 10);
    } catch (secondError) {
      console.error('[generateAppointmentId:sequence_failed]', secondError);
      // Failover to secure random suffix in case raw SQL is completely blocked
      nextval = Math.floor(100000 + Math.random() * 900000);
    }
  }

  const paddedSeq = String(nextval).padStart(6, '0');
  return `${prefix}${paddedSeq}`;
}

