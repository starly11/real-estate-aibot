import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import LeadRow from './LeadRow';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useToast } from '../ui/ToastProvider';
import { cn } from '../../utils/cn';

export function LeadsTable({ leads, selectedLeadId, onSelect, onStatusChange, className }) {
  const { showToast } = useToast();
  const [activeId, setActiveId] = useState(selectedLeadId);

  useEffect(() => {
    setActiveId(selectedLeadId);
  }, [selectedLeadId]);

  return (
    <Card className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <h3 className="text-2xl font-bold text-primary">Recent Leads</h3>
        <div className="flex gap-3">
          <Button onClick={() => showToast('CSV download coming soon')} size="sm" variant="secondary">
            Export CSV
          </Button>
          <Button caps={false} onClick={() => showToast('All leads marked as read')} size="sm" variant="ghost">
            Mark All as Read
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-surfaceAlt">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary"> </th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Name</th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Phone</th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Looking For</th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Budget</th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Date</th>
              <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Status</th>
              <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.map((lead) => (
              <LeadRow
                key={lead._id || lead.id}
                isActive={(lead._id || lead.id) === activeId}
                lead={lead}
                onStatusChange={() => onStatusChange(lead._id || lead.id)}
                onView={() => {
                  const id = lead._id || lead.id;
                  setActiveId(id);
                  onSelect(id);
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border px-6 py-4 text-xs font-bold uppercase tracking-[0.05em] text-textSecondary">
        <span>Showing 1-5 of {leads.length} leads</span>
        <div className="flex gap-2">
          <Button caps={false} size="sm" variant="secondary">
            Prev
          </Button>
          <Button caps={false} size="sm" variant="secondary">
            Next
          </Button>
        </div>
      </div>
    </Card>
  );
}

LeadsTable.propTypes = {
  leads: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectedLeadId: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
  onStatusChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default LeadsTable;
