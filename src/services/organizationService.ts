import axios from "axios";
import type { Organization } from "../types";

const API_BASE_URL = "https://finassist-backend-ec2.agrimkafle.com.np/api";

export const organizationService = {
  async getOrganization(orgId: string): Promise<Organization> {
    try {
      const response = await axios.get<Organization>(
        `${API_BASE_URL}/e-commerce/org/${orgId}`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching organization:", error);
      throw new Error("Failed to fetch organization data");
    }
  },
};

export default organizationService;
