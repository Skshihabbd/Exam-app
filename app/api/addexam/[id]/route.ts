import { NextRequest } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { categoryController } from "@/backend/modules/controllers/addExamController";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  // সরাসরি access, await লাগবে না
  return categoryController.get(req, (await params)?.id);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  return categoryController.update(req, (await params)?.id);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  return categoryController.delete((await params)?.id);
}