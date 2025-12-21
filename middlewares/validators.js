import { body, param, query } from "express-validator";
import { handleValidationErrors } from "./validation.js";

// Cart items validators
export const validateCartItemCreate = [
  body("productId").isInt().withMessage("productId must be an integer"),
  body("quantity")
    .isInt({ min: 1, max: 10 })
    .withMessage("Quantity must be an integer between 1 and 10"),
  handleValidationErrors,
];

export const validateCartItemUpdate = [
  param("productId").isInt().withMessage("productId param must be an integer"),
  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be a number greater than 0"),
  body("deliveryOptionId")
    .optional()
    .isInt()
    .withMessage("deliveryOptionId must be an integer"),
  handleValidationErrors,
];

export const validateCartItemDelete = [
  param("productId").isInt().withMessage("productId param must be an integer"),
  handleValidationErrors,
];

// Orders validators
export const validateOrderParam = [
  param("orderId").isInt().withMessage("orderId param must be an integer"),
  handleValidationErrors,
];

// Example product query validator
export const validateProductQuery = [
  query("search").optional().isString().withMessage("search must be a string"),
  handleValidationErrors,
];

export default {
  validateCartItemCreate,
  validateCartItemUpdate,
  validateCartItemDelete,
  validateOrderParam,
  validateProductQuery,
};
