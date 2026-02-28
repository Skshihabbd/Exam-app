import mongoose, { Schema, model, models } from "mongoose";
import { ICategory } from "../interfaces/addExamInterface";

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    color: { type: String, required: true },
    questions: { type: String, required: true },
    description: { type: String, required: true },
    tag: { type: String, required: true },
  },
  { timestamps: true }
);

const Category = models.Category || model<ICategory>("Category", categorySchema);

export default Category;