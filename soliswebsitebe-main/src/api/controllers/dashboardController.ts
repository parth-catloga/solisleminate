import { Request, Response } from 'express';
import { getDashboardStats, getRecentData } from '../../services/dashboardService';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export const getDashboardAnalytics = async (req: Request, res: Response) => {
    try {
        const stats = await getDashboardStats();
        const recentData = await getRecentData();

        return sendSuccess(res, { stats, recentData }, 'Dashboard data fetched successfully');
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        return sendError(res, 500, 'Failed to fetch dashboard data');
    }
};
