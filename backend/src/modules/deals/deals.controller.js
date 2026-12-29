import * as dealsService from "./deals.service.js";

import {
  dealIdSchema,
  createDealSchema,
  updateDealSchema,
  updateDealStageSchema,
} from "../../validation/dealsSchema.js";

// GET DEALS
export const getDeals = async (req, res) => {
  const deals = await dealsService.getDeals(req.user);

  res.status(200).json({
    success: true,
    data: deals,
  });
};

export const getDealById = async (req, res) => {
  const id = dealIdSchema.parse(req.params.id);

  const deal = await dealsService.getDealById(id, req.user);

  res.status(200).json({
    success: true,
    data: deal,
  });
};

//Create deal
export const createDeal = async (req, res) => {
  const data = createDealSchema.parse(req.body);

  const deal = await dealsService.createDeal(data, req.user);

  res.status(201).json({
    success: true,
    message: "Deal created successfully",
    data: deal,
  });
};

//Update deal
export const updateDeal = async (req, res) => {
  const id = dealIdSchema.parse(req.params.id);
  const data = updateDealSchema.parse(req.body);

  const deal = await dealsService.updateDeal(id, data, req.user);

  res.status(200).json({
    success: true,
    message: "Deal updated successfully",
    data: deal,
  });
};

//Update deal stage
export const updateDealStage = async (req, res) => {
  const id = dealIdSchema.parse(req.params.id);
  const data = updateDealStageSchema.parse(req.body);

  const deal = await dealsService.updateDealStage(id, data, req.user);

  res.status(200).json({
    success: true,
    message: "Deal stage updated successfully",
    data: deal,
  });
};

//delete deal
export const deleteDeal = async (req, res) => {
  const id = dealIdSchema.parse(req.params.id);

  await dealsService.deleteDeal(id, req.user);

  res.status(200).json({
    success: true,
    message: "Deal deleted successfully",
  });
};

// REtreve deal options
export const getDealOptions = async (req, res) => {
  const options = await dealsService.getDealOptions(req.user);

  res.status(200).json({
    success: true,
    data: options,
  });
};
