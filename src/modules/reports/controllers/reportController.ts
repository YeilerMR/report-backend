import { Request, Response } from "express";
import { ReportService } from "../services/reportService";
import { prisma } from "../../../lib/prisma";

const reportService = new ReportService(prisma);

export const generateReport = async (req: Request, res: Response) => {

    try {
        const { template_id, tasks } = req.body;
        const report = await reportService.generate(template_id, tasks)
        res.json({ success: true, report})
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};