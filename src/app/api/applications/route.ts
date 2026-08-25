import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { applications } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const result = await db
      .select()
      .from(applications)
      .orderBy(desc(applications.createdAt));
    return NextResponse.json({ applications: result });
  } catch (error) {
    console.error("GET /api/applications error:", error);
    return NextResponse.json(
      { error: "Ошибка при получении заявок" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, race, age, height, origin, biography, skills } = body;

    // Validation
    if (!firstName || !lastName || !race || !age || !height || !origin || !biography || !skills) {
      return NextResponse.json(
        { error: "Все поля обязательны для заполнения" },
        { status: 400 }
      );
    }

    if (typeof age !== "number" || age < 1 || age > 9999) {
      return NextResponse.json(
        { error: "Возраст должен быть числом от 1 до 9999" },
        { status: 400 }
      );
    }

    if (typeof height !== "number" || height < 50 || height > 500) {
      return NextResponse.json(
        { error: "Рост должен быть числом от 50 до 500 см" },
        { status: 400 }
      );
    }

    const [newApp] = await db
      .insert(applications)
      .values({
        firstName: String(firstName).trim(),
        lastName: String(lastName).trim(),
        race: String(race).trim(),
        age: Number(age),
        height: Number(height),
        origin: String(origin).trim(),
        biography: String(biography).trim(),
        skills: String(skills).trim(),
        status: "pending",
      })
      .returning();

    return NextResponse.json(
      { message: "Заявка успешно отправлена", application: newApp },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/applications error:", error);
    return NextResponse.json(
      { error: "Ошибка при создании заявки" },
      { status: 500 }
    );
  }
}
