import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertInquiry } from "@shared/schema";

export function useCreateInquiry() {
  return useMutation({
    mutationFn: async (data: InsertInquiry) => {
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit inquiry");
      }
      return api.inquiries.create.responses[201].parse(await res.json());
    },
  });
}
