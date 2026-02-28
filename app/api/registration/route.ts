// app/api/login/route.ts
import { NextRequest } from "next/server";
import { authController } from "@/backend/modules/controllers/userController";
import dbConnect from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  await dbConnect();
  return authController(req);
}
