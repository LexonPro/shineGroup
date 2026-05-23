const EducationInquiry = require('../models/EducationInquiry');
const VenturesInquiry = require('../models/VenturesInquiry');
const SecurityInquiry = require('../models/SecurityInquiry');

// @desc    Get dashboard metrics & trend analytics
// @route   GET /api/stats/dashboard
// @access  Private (Admin Only)
const getDashboardStats = async (req, res) => {
  try {
    // 1. Sector counts
    const countEdu = await EducationInquiry.countDocuments();
    const countVentures = await VenturesInquiry.countDocuments();
    const countSecurity = await SecurityInquiry.countDocuments();
    
    // 2. Pending vs Contacted counts
    const eduPending = await EducationInquiry.countDocuments({ status: 'pending' });
    const eduContacted = await EducationInquiry.countDocuments({ status: 'contacted' });

    const venturesPending = await VenturesInquiry.countDocuments({ status: 'pending' });
    const venturesContacted = await VenturesInquiry.countDocuments({ status: 'contacted' });

    const securityPending = await SecurityInquiry.countDocuments({ status: 'pending' });
    const securityContacted = await SecurityInquiry.countDocuments({ status: 'contacted' });

    const totalInquiries = countEdu + countVentures + countSecurity;
    const totalPending = eduPending + venturesPending + securityPending;
    const totalContacted = eduContacted + venturesContacted + securityContacted;

    // 3. Simple Weekly Trend (Last 7 Days)
    const trends = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      
      const startOfDay = new Date(date.setHours(0, 0, 0, 0));
      const endOfDay = new Date(date.setHours(23, 59, 59, 999));

      const dayName = startOfDay.toLocaleDateString('en-US', { weekday: 'short' });
      
      const eduDayCount = await EducationInquiry.countDocuments({
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });
      const venturesDayCount = await VenturesInquiry.countDocuments({
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });
      const securityDayCount = await SecurityInquiry.countDocuments({
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });

      trends.push({
        day: dayName,
        date: startOfDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        education: eduDayCount,
        ventures: venturesDayCount,
        security: securityDayCount,
        total: eduDayCount + venturesDayCount + securityDayCount
      });
    }

    res.json({
      success: true,
      data: {
        summary: {
          totalInquiries,
          totalPending,
          totalContacted,
          education: { total: countEdu, pending: eduPending, contacted: eduContacted },
          ventures: { total: countVentures, pending: venturesPending, contacted: venturesContacted },
          security: { total: countSecurity, pending: securityPending, contacted: securityContacted }
        },
        trends
      }
    });

  } catch (error) {
    console.error('[STATS ERROR]', error.message);
    res.status(500).json({ success: false, message: 'Failed to aggregate dashboard analytics' });
  }
};

module.exports = {
  getDashboardStats
};
