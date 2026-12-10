// Business Logic Layer: Validation & Status Rules (Assigned: Junrey Roxas)
import { CATEGORIES } from '../theme.js';

// One-way incident lifecycle: Open -> In Progress -> Resolved (locked)
const NEXT_STATUS_MAP = {
  Open: { next: 'In Progress', label: 'Mark In Progress' },
  'In Progress': { next: 'Resolved', label: 'Mark Resolved' },
};

export function getNextStatus(status) {
  return NEXT_STATUS_MAP[status] || null;
}

export function validateReport(report) {
  if (!report) return { isValid: false, error: 'Report data is required.' };

  const title = (report.title || '').trim();
  const location = (report.location || '').trim();
  const description = (report.description || '').trim();

  if (title.length < 3) {
    return { isValid: false, error: 'Title must be at least 3 characters.' };
  }
  if (title.length > 80) {
    return { isValid: false, error: 'Title must not exceed 80 characters.' };
  }
  if (!CATEGORIES.includes(report.category)) {
    return { isValid: false, error: 'Please select a valid category.' };
  }
  if (location.length < 2) {
    return { isValid: false, error: 'Please enter the campus location or zone.' };
  }
  if (location.length > 120) {
    return { isValid: false, error: 'Location must not exceed 120 characters.' };
  }
  if (description.length < 5) {
    return { isValid: false, error: 'Description must be at least 5 characters.' };
  }
  if (description.length > 500) {
    return { isValid: false, error: 'Description must not exceed 500 characters.' };
  }

  return { isValid: true, error: null };
}
