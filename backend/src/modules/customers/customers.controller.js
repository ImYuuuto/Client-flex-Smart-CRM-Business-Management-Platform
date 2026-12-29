import {
  createCustomerSchema,
  customerIdSchema,
  updateCustomerSchema,
} from "../../validation/customerSchema.js";
import * as customerService from "./customers.service.js";
import AppError from "../../utils/AppError.js";

export const getCustomerDetails = async (req, res) => {
  const result = customerIdSchema.safeParse(req.params.id);
  if (!result.success) {
    throw new AppError("Invalid customer ID", 400);
  }
  const data = await customerService.getCustomerDetails(result.data, req.user);
  res.status(200).json({ success: true, data });
};

export const getCustomers = async (req, res) => {
  const customers = await customerService.getCustomers(req.user);

  res.status(200).json({
    success: true,
    data: customers,
  });
};

export const getCustomerById = async (req, res) => {
  const id = customerIdSchema.parse(req.params.id);

  const customer = await customerService.getCustomerById(id, req.user);

  res.status(200).json({
    success: true,
    data: customer,
  });
};

export const createCustomer = async (req, res) => {
  const data = createCustomerSchema.parse(req.body);

  const customer = await customerService.createCustomer(data, req.user);

  res.status(201).json({
    success: true,
    message: "Customer created successfully",
    data: customer,
  });
};

export const updateCustomer = async (req, res) => {
  const id = customerIdSchema.parse(req.params.id);
  const data = updateCustomerSchema.parse(req.body);

  const customer = await customerService.updateCustomer(id, data, req.user);

  res.status(200).json({
    success: true,
    message: "Customer updated successfully",
    data: customer,
  });
};

export const deleteCustomer = async (req, res) => {
  const id = customerIdSchema.parse(req.params.id);

  await customerService.deleteCustomer(id, req.user);

  res.status(200).json({
    success: true,
    message: "Customer deleted successfully",
  });
};

export const getCustomerOptions = async (req, res) => {
  const options = await customerService.getCustomerOptions(req.user);

  res.status(200).json({
    success: true,
    data: options,
  });
};
