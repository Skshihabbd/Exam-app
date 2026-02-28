import { ICategory } from "../interfaces/addExamInterface";
import Category from "../models/addExamModel";

export const categoryService = {
  async createCategory(data: ICategory) {
    const category = new Category(data);
    return await category.save();
  },

  async getCategories() {
    return await Category.find().sort({ createdAt: -1 });
  },

  async getCategoryById(id: string) {
    return await Category.findById(id);
  },

  async updateCategory(id: string, data: Partial<ICategory>) {
    return await Category.findByIdAndUpdate(id, data, { new: true });
  },

  async deleteCategory(id: string) {
    return await Category.findByIdAndDelete(id);
  },
};