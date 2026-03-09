import { PrismaClient } from "../../../../generated/prisma/client";

export class ReportService {
    constructor (private prisma: PrismaClient) {}

    async generate(templateId: string, tasks: any[]) {
        const template = await this.prisma.template.findUnique({ where: {id: templateId} })
        if (!template) throw new Error('Template not found');

        const fullPrompt = '...';
        const content = await callGroq(fullPrompt);
        await this.prisma.report.create({ data: { ... } });

        return { sections: [...] }
    }
}