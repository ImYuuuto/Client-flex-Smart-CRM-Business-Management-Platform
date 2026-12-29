import { api } from "../../../api/api";

const contactService = {
  sendMessage: async (data) => (await api.post("/contact", data)).data,
};

export default contactService;
