import * as employeeService from "./employees.service.js";

import {
  createEmployeeSchema,
  updateEmployeeSchema,
  updateEmployeeStatusSchema,
  resetEmployeePasswordSchema,
  employeeIdSchema,
} from "../../validation/employeesSchema.js";

//Get all employees==================================================================================
export const getEmployees = async (req, res) => {
  const employees = await employeeService.getEmployees(req.user);

  return res.status(200).json({
    success: true,
    data: employees,
  });
};

//Get employee by ID===================================================================================
export const getEmployeeById = async (req, res) => {
  const id = employeeIdSchema.parse(req.params.id);

  const employee = await employeeService.getEmployeeById(id, req.user);

  return res.status(200).json({
    success: true,
    data: employee,
  });
};

//Create employee======================================================================================
export const createEmployee = async (req, res) => {
  const data = createEmployeeSchema.parse(req.body);

  const employee = await employeeService.createEmployee(data, req.user);

  return res.status(201).json({
    success: true,
    message: "Employee created successfully",
    data: employee,
  });
};

//Update employee information========================================================================
export const updateEmployee = async (req, res) => {
  const id = employeeIdSchema.parse(req.params.id);
  const data = updateEmployeeSchema.parse(req.body);

  const employee = await employeeService.updateEmployee(id, data, req.user);

  return res.status(200).json({
    success: true,
    message: "Employee updated successfully",
    data: employee,
  });
};

//Update employee status===============================================================================
export const updateEmployeeStatus = async (req, res) => {
  const id = employeeIdSchema.parse(req.params.id);
  const data = updateEmployeeStatusSchema.parse(req.body);

  const employee = await employeeService.updateEmployeeStatus(
    id,
    data,
    req.user,
  );

  return res.status(200).json({
    success: true,
    message: data.is_active
      ? "Employee activated successfully"
      : "Employee deactivated successfully",
    data: employee,
  });
};

//Reset employee password==========================================================================
export const resetEmployeePassword = async (req, res) => {
  const id = employeeIdSchema.parse(req.params.id);
  const data = resetEmployeePasswordSchema.parse(req.body);

  await employeeService.resetEmployeePassword(id, data, req.user);

  return res.status(200).json({
    success: true,
    message: "Password reset successfully",
  });
};


