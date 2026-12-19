const EducationInquiry = require('../models/EducationInquiry');
const VenturesInquiry = require('../models/VenturesInquiry');
const SecurityInquiry = require('../models/SecurityInquiry');

const getUtcDayKey = (date) => date.toISOString().slice(0, 10);

const aggregateDivision = async (Model, startDate) => {
  const [result] = await Model.aggregate([
    {
      $facet: {
        statusCounts: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
        dailyCounts: [
          { $match: { createdAt: { $gte: startDate } } },
          {
            $group: {
              _id: {
                $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'UTC' },
              },
              count: { $sum: 1 },
            },
          },
        ],
      },
    },
  ]);

  let pending = 0;
  let contacted = 0;
  for (const row of result?.statusCounts || []) {
    if (row._id === 'pending') pending = row.count;
    if (row._id === 'contacted') contacted = row.count;
  }

  const dailyMap = new Map();
  for (const row of result?.dailyCounts || []) {
    dailyMap.set(row._id, row.count);
  }

  return {
    total: pending + contacted,
    pending,
    contacted,
    dailyMap,
  };
};

// @desc    Get dashboard metrics & 7-day trend analytics (3 parallel aggregations)
// @route   GET /api/stats/dashboard
// @access  Private (Admin / Superadmin)
const getDashboardStats = async (_req, res, next) => {
  try {
    const now = new Date();
    const startDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 6));

    const [edu, ventures, security] = await Promise.all([
      aggregateDivision(EducationInquiry, startDate),
      aggregateDivision(VenturesInquiry, startDate),
      aggregateDivision(SecurityInquiry, startDate),
    ]);

    const trends = [];
    for (let i = 6; i >= 0; i -= 1) {
      const dayDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
      const key = getUtcDayKey(dayDate);
      const eduCount = edu.dailyMap.get(key) || 0;
      const venturesCount = ventures.dailyMap.get(key) || 0;
      const securityCount = security.dailyMap.get(key) || 0;

      trends.push({
        day: dayDate.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
        date: dayDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
        education: eduCount,
        ventures: venturesCount,
        security: securityCount,
        total: eduCount + venturesCount + securityCount,
      });
    }

    return res.json({
      success: true,
      data: {
        summary: {
          totalInquiries: edu.total + ventures.total + security.total,
          totalPending: edu.pending + ventures.pending + security.pending,
          totalContacted: edu.contacted + ventures.contacted + security.contacted,
          education: { total: edu.total, pending: edu.pending, contacted: edu.contacted },
          ventures: { total: ventures.total, pending: ventures.pending, contacted: ventures.contacted },
          security: { total: security.total, pending: security.pending, contacted: security.contacted },
        },
        trends,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getDashboardStats };
