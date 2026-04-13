const Lead = require('../models/Lead');
const Conversation = require('../models/Conversation');

const getLeads = async (req, res, next) => {
  try {
    const {
      status,
      page = 1,
      limit = 20,
      search,
      startDate,
      endDate,
    } = req.query;

    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit, 10))
        .lean(),
      Lead.countDocuments(filter),
    ]);

    const stats = await Lead.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statsMap = { new: 0, contacted: 0, closed: 0, not_interested: 0 };
    stats.forEach((s) => {
      statsMap[s._id] = s.count;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = await Lead.countDocuments({ createdAt: { $gte: today } });

    res.json({
      leads,
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalPages: Math.ceil(total / parseInt(limit, 10)),
      },
      stats: {
        total: await Lead.countDocuments(),
        new: statsMap.new,
        contacted: statsMap.contacted,
        closed: statsMap.closed,
        notInterested: statsMap.not_interested,
        today: todayCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getLeadById = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const conversation = await Conversation.findOne({ sessionId: lead.sessionId }).lean();

    res.json({ lead, conversation: conversation || null });
  } catch (error) {
    next(error);
  }
};

const updateLead = async (req, res, next) => {
  try {
    const { status, agentNotes } = req.body;

    const allowedStatuses = ['new', 'contacted', 'closed', 'not_interested'];
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const update = {};
    if (status) update.status = status;
    if (agentNotes !== undefined) update.agentNotes = agentNotes;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true },
    );

    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    res.json({ lead });
  } catch (error) {
    next(error);
  }
};

const exportLeadsCSV = async (req, res, next) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();

    const headers = [
      'Name', 'Phone', 'Email', 'Intent', 'Budget',
      'Bedrooms', 'Status', 'Source', 'Date', 'Agent Notes',
    ];

    const rows = leads.map((lead) => [
      `"${lead.name || ''}"`,
      `"${lead.phone || ''}"`,
      `"${lead.email || ''}"`,
      `"${lead.intent || ''}"`,
      `"${lead.budget || ''}"`,
      `"${lead.bedrooms || ''}"`,
      `"${lead.status || ''}"`,
      `"${lead.source || ''}"`,
      `"${new Date(lead.createdAt).toLocaleDateString('en-US')}"`,
      `"${(lead.agentNotes || '').replace(/"/g, "'")}"`,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="prestige-realty-leads-${Date.now()}.csv"`);
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = { getLeads, getLeadById, updateLead, exportLeadsCSV };
