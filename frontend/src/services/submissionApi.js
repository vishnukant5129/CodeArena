import api from "../api/axios";

export const submissionApi = {
  runCode: async (submissionData) => {
    const response = await api.post("/submissions/run", submissionData);
    return response.data;
  },

  createSubmission: async (submissionData) => {
    const response = await api.post("/submissions", submissionData);
    return response.data;
  },

  getMySubmissions: async () => {
    const response = await api.get("/submissions/my");
    return response.data;
  },

  getSubmissionById: async (id) => {
    const response = await api.get(`/submissions/${id}`);
    return response.data;
  },
};
