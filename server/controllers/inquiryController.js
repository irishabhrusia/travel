const { z } = require('zod');
const Inquiry = require('../models/Inquiry');
const { sendInquiryEmail } = require('../utils/emailService');
const { sendLeadPushNotification } = require('../utils/pushNotificationService');

// Phone Validator Regex: accepts valid 10-digit Indian numbers (+91 prefix optional, starts with 6-9) OR international E.164 phone numbers (+1 to +999 with 7-15 digits)
const validPhoneRegex = /^(?:(?:\+?91[\s-]?)?[6-9]\d{9}|\+[1-9]\d{6,14})$/;

// Zod Schema for Public Inquiry Submission
const createInquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100).trim(),
  phone: z
    .string()
    .trim()
    .regex(validPhoneRegex, 'Please enter a valid 10-digit mobile number or international phone number with country code'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')).default(''),
  source: z.enum(['home-plan-trip', 'tour-popup', 'contact', 'cab', 'hotels-flights']).default('contact'),
  destination: z.string().optional().default(''),
  packageTitle: z.string().optional().default(''),
  travelDate: z
    .string()
    .optional()
    .default('')
    .transform((val) => {
      if (!val || typeof val !== 'string') return '';
      const trimmed = val.trim();
      if (!trimmed || trimmed === 'Flexible') return trimmed;
      // Sanitize YYYY-MM-DD to clamp year within currentYear to currentYear + 1
      const parts = trimmed.split('-');
      if (parts.length === 3 && parts[0].length === 4) {
        const y = parseInt(parts[0], 10);
        const currY = new Date().getFullYear();
        if (y < currY) parts[0] = String(currY);
        else if (y > currY + 1) parts[0] = String(currY + 1);
        return parts.join('-');
      }
      return trimmed;
    }),
  adults: z.union([z.string(), z.number()]).optional().transform((v) => String(v || '2')),
  kids: z.union([z.string(), z.number()]).optional().transform((v) => String(v || '0')),
  budget: z.string().optional().default(''),
  message: z.string().optional().default(''),
  website_trap: z.string().optional().default(''), // Honeypot field for spam prevention
});

// Zod Schema for Admin Inquiry Update
const updateInquirySchema = z.object({
  status: z.enum(['new', 'contacted', 'booked', 'cancelled']).optional(),
  notes: z.string().optional(),
  followUpDate: z.string().optional(),
  isRead: z.boolean().optional(),
});

/**
 * @route   POST /api/inquiries
 * @desc    Public inquiry submission from website forms
 * @access  Public
 */
const createInquiry = async (req, res, next) => {
  try {
    const data = req.body;

    // 1. Honeypot check: If the hidden bot field is filled, silently ignore and return success
    if (data.website_trap && data.website_trap.trim() !== '') {
      console.warn('🤖 Bot detected via honeypot trap. Silently dropping inquiry.');
      return res.status(200).json({
        success: true,
        message: 'Inquiry received successfully',
        data: null,
      });
    }

    // Clean up phone number (remove spaces, dashes)
    let cleanedPhone = data.phone.replace(/[\s-]/g, '');
    if (!cleanedPhone.startsWith('+') && cleanedPhone.length === 10 && /^[6-9]\d{9}$/.test(cleanedPhone)) {
      cleanedPhone = '+91' + cleanedPhone;
    }

    // 2. Save inquiry to MongoDB
    const inquiry = await Inquiry.create({
      name: data.name,
      phone: cleanedPhone,
      email: data.email || '',
      source: data.source || 'contact',
      destination: data.destination || '',
      packageTitle: data.packageTitle || '',
      travelDate: data.travelDate || '',
      adults: String(data.adults || '2'),
      kids: String(data.kids || '0'),
      budget: data.budget || '',
      message: data.message || '',
      status: 'new',
      isRead: false,
    });

    // 3. Asynchronously trigger email & Web Push notifications (never blocks customer response)
    setImmediate(() => {
      sendInquiryEmail(inquiry).catch((err) =>
        console.warn('⚠️ Background email trigger failed:', err.message)
      );
      sendLeadPushNotification(inquiry).catch((err) =>
        console.warn('⚠️ Background push notification failed:', err.message)
      );
    });

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully! Our team will contact you shortly.',
      data: {
        id: inquiry._id,
        name: inquiry.name,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/inquiries
 * @desc    Get paginated, filtered, searchable list of inquiries
 * @access  Private (Admin)
 */
const getInquiries = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const { status, source, search, startDate, endDate, isRead } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (source && source !== 'all') {
      query.source = source;
    }

    if (typeof isRead !== 'undefined' && isRead !== '') {
      query.isRead = isRead === 'true';
    }

    // Search by name, phone, email, destination, package
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { phone: searchRegex },
        { email: searchRegex },
        { destination: searchRegex },
        { packageTitle: searchRegex },
      ];
    }

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }

    const [inquiries, total] = await Promise.all([
      Inquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Inquiry.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    res.status(200).json({
      success: true,
      message: 'Inquiries retrieved successfully',
      data: {
        inquiries,
        pagination: {
          total,
          page,
          totalPages,
          limit,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/inquiries/unread-count
 * @desc    Get count of unread inquiries and the 5 latest for bell icon dropdown
 * @access  Private (Admin)
 */
const getUnreadCount = async (req, res, next) => {
  try {
    const [unreadCount, latestUnread] = await Promise.all([
      Inquiry.countDocuments({ isRead: false }),
      Inquiry.find({ isRead: false })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name phone destination packageTitle source createdAt isRead status'),
    ]);

    res.status(200).json({
      success: true,
      data: {
        unreadCount,
        latestUnread,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/inquiries/:id
 * @desc    Get single inquiry details
 * @access  Private (Admin)
 */
const getInquiryById = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
        data: null,
      });
    }

    // Automatically mark as read when opened
    if (!inquiry.isRead) {
      inquiry.isRead = true;
      await inquiry.save();
    }

    res.status(200).json({
      success: true,
      data: { inquiry },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/admin/inquiries/:id
 * @desc    Update status, notes, follow-up date, or read state
 * @access  Private (Admin)
 */
const updateInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
        data: null,
      });
    }

    const { status, notes, followUpDate, isRead } = req.body;

    if (typeof status !== 'undefined') inquiry.status = status;
    if (typeof notes !== 'undefined') inquiry.notes = notes;
    if (typeof followUpDate !== 'undefined') inquiry.followUpDate = followUpDate;
    if (typeof isRead !== 'undefined') inquiry.isRead = isRead;

    await inquiry.save();

    res.status(200).json({
      success: true,
      message: 'Inquiry updated successfully',
      data: { inquiry },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/admin/inquiries/:id
 * @desc    Delete an inquiry permanently
 * @access  Private (Admin)
 */
const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Inquiry deleted successfully',
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/admin/inquiries/export
 * @desc    Export inquiries as downloadable CSV file
 * @access  Private (Admin)
 */
const exportInquiriesCSV = async (req, res, next) => {
  try {
    const { status, source, startDate, endDate } = req.query;

    const query = {};
    if (status && status !== 'all') query.status = status;
    if (source && source !== 'all') query.source = source;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.createdAt.$lte = end;
      }
    }

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 });

    const escapeCSV = (field) => {
      if (field === null || field === undefined) return '""';
      const str = String(field).replace(/"/g, '""');
      return `"${str}"`;
    };

    const headers = [
      'ID',
      'Date & Time',
      'Customer Name',
      'Phone Number',
      'Email',
      'Source',
      'Destination / Tour',
      'Package Title',
      'Travel Date',
      'Adults',
      'Kids',
      'Budget',
      'Status',
      'Follow-up Date',
      'Notes',
      'Customer Message',
    ];

    const rows = inquiries.map((inq) => [
      escapeCSV(inq._id),
      escapeCSV(inq.createdAt ? inq.createdAt.toISOString() : ''),
      escapeCSV(inq.name),
      escapeCSV(inq.phone),
      escapeCSV(inq.email),
      escapeCSV(inq.source),
      escapeCSV(inq.destination),
      escapeCSV(inq.packageTitle),
      escapeCSV(inq.travelDate),
      escapeCSV(inq.adults),
      escapeCSV(inq.kids),
      escapeCSV(inq.budget),
      escapeCSV(inq.status),
      escapeCSV(inq.followUpDate),
      escapeCSV(inq.notes),
      escapeCSV(inq.message),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

    const filename = `ytc-leads-${new Date().toISOString().slice(0, 10)}.csv`;

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createInquirySchema,
  updateInquirySchema,
  createInquiry,
  getInquiries,
  getUnreadCount,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
  exportInquiriesCSV,
};

