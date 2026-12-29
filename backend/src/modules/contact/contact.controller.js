import { sendContactMessage } from "./contact.service.js";

export const submitContact = async (req, res) => {
  await sendContactMessage(req.body);
  res.status(200).json({
    success: true,
    message: "Your message has been submitted successfully.",
  });
};
