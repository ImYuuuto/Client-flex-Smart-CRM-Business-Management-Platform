import * as companyService from "./company.service.js";

export const getCompanySettings = async (req, res) => {
  const data = await companyService.getCompanySettings(req.user);
  res.status(200).json({ success: true, data });
};

export const updateCompanySettings = async (req, res) => {
  const data = await companyService.updateCompanySettings(req.body, req.user);
  res.status(200).json({
    success: true,
    message: "Company settings updated successfully",
    data,
  });
};
