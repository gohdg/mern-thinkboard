// model 정의시 파일명은 대문자로 시작하고 단수 형태여야한다.

import mongoose from "mongoose";

// 1 - create a schema
// 2 - model based off of that schema

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
