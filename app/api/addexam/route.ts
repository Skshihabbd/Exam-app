import { NextRequest } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { categoryController } from "@/backend/modules/controllers/addExamController";

export async function POST(req: NextRequest) {
  await dbConnect();
  return categoryController.create(req);
}

export async function GET(req: NextRequest) {
  await dbConnect();
  return categoryController.list();
}


