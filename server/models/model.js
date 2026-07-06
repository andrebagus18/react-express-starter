import sequelize from "../configs/sequelize.js";
import { DataTypes } from "sequelize";

const Model = sequelize.define(
  "Model",
  {
    task: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: "mini_model",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Todo;
