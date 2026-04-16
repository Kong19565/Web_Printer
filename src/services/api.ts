/**
 * API Service Layer (Database Connection Bridge)
 * This layer handles all communication with your backend database.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const dbService = {
  // Fetch printers available in the database
  async getPrinters() {
    // Current mock, replace with actual fetch:
    // const res = await fetch(`${API_BASE_URL}/printers`);
    // return res.json();
    return [
      { id: "STEC-Printer-01", name: "Library", status: "online" },
      { id: "STEC-Printer-02", name: "Lobby", status: "online" },
    ];
  },

  // Save print job to database
  async createPrintJob(jobData: any) {
    console.log("Saving job to database:", jobData);
    // const res = await fetch(`${API_BASE_URL}/jobs`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(jobData),
    // });
    // return res.json();
    return { success: true, jobId: "PX-" + Math.floor(Math.random() * 100000) };
  },

  // Update job status (Printing -> Completed)
  async updateJobStatus(jobId: string, status: string) {
    console.log(`Updating job ${jobId} to status: ${status}`);
    // return fetch(`${API_BASE_URL}/jobs/${jobId}`, { ... });
  }
};