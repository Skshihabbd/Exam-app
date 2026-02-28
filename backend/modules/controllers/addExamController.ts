import { NextRequest, NextResponse } from "next/server";
import { categoryService } from "../services/addExamService";

export const categoryController = {
  // CREATE
  async create(req: NextRequest) {
    try {
      const body = await req.json();
      const category = await categoryService.createCategory(body);
      return NextResponse.json({ success: true, category });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { success: false, message: "Failed to create category" },
        { status: 500 }
      );
    }
  },

  // LIST ALL
  async list() {
    try {
      const categories = await categoryService.getCategories();
      return NextResponse.json({ success: true, categories });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { success: false, message: "Failed to fetch categories" },
        { status: 500 }
      );
    }
  },

  // GET SINGLE CATEGORY
  async get(req: NextRequest, id: string) {
console.log("fer", id);

    try {
      const category = await categoryService.getCategoryById(id);
      if (!category)
        return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });

      return NextResponse.json({ success: true, category });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { success: false, message: "Failed to fetch category" },
        { status: 500 }
      );
    }
  },

  // UPDATE CATEGORY
  async update(req: NextRequest, id: string) {
    try {
      const body = await req.json();
      const updatedCategory = await categoryService.updateCategory(id, body);
      if (!updatedCategory)
        return NextResponse.json(
          { success: false, message: "Category not found" },
          { status: 404 }
        );

      return NextResponse.json({ success: true, category: updatedCategory });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { success: false, message: "Failed to update category" },
        { status: 500 }
      );
    }
  },

  // DELETE CATEGORY
  async delete(id: string) {
    try {
      const deletedCategory = await categoryService.deleteCategory(id);
      if (!deletedCategory)
        return NextResponse.json(
          { success: false, message: "Category not found" },
          { status: 404 }
        );

      return NextResponse.json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { success: false, message: "Failed to delete category" },
        { status: 500 }
      );
    }
  },
};