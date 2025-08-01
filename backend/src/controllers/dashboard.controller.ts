

// controllers/dashboard.controller.ts

import { Request, Response } from 'express';
import * as dashboardService from '../services/dashboard.service';
import { Parser } from 'json2csv';

export const getDashboardData = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, month, year } = req.query;
    const data = await dashboardService.getDashboardData({
      startDate: startDate as string,
      endDate: endDate as string,
      month: month as string,
      year: year as string,
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error('[DashboardController] Error fetching dashboard data:', error);
    return res.status(500).json({ message: 'Failed to load dashboard data' });
  }
};

export const exportDashboardCSV = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, month, year } = req.query;
    const data = await dashboardService.getDashboardData({
      startDate: startDate as string,
      endDate: endDate as string,
      month: month as string,
      year: year as string,
    });

    const parser = new Parser({
      fields: ['patientId', 'name', 'admittedAt', 'dischargedAt', 'doctorName', 'bedNumber'],
    });

    const csv = parser.parse(data.recordsForExport);

    res.header('Content-Type', 'text/csv');
    res.attachment('dashboard-data.csv');
    return res.send(csv);
  } catch (error) {
    console.error('[DashboardController] CSV Export Error:', error);
    return res.status(500).json({ message: 'Failed to export dashboard data' });
  }
};
