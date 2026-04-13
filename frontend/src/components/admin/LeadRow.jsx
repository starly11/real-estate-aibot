import PropTypes from 'prop-types';
import { FiEye, FiMessageSquare } from 'react-icons/fi';
import Badge from '../ui/Badge';
import Input from '../ui/Input';
import { formatDate } from '../../utils/formatDate';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

export function LeadRow({ lead, isActive, onView, onStatusChange }) {
  return (
    <tr className={cn(isActive ? 'bg-surfaceAlt' : 'hover:bg-surfaceAlt', 'transition duration-200')}>
      <td className="px-6 py-4">
        <Input type="checkbox" />
      </td>
      <td className="px-4 py-4 text-sm font-bold text-primary">{lead.name}</td>
      <td className="px-4 py-4 text-sm text-textSecondary">{lead.phone}</td>
      <td className="px-4 py-4 text-sm text-textSecondary">{lead.lookingFor}</td>
      <td className="px-4 py-4 text-sm text-textSecondary">{lead.budget}</td>
      <td className="px-4 py-4 text-sm text-textSecondary">{formatDate(lead.createdAt || lead.date)}</td>
      <td className="px-4 py-4">
        <button onClick={onStatusChange} type="button">
          <Badge tone={lead.status}>{lead.status.replace('_', ' ')}</Badge>
        </button>
      </td>
      <td className="px-6 py-4 text-right">
        <Button
          caps={false}
          className="mr-2 px-2"
          icon={<FiEye />}
          onClick={() => onView(lead)}
          size="sm"
          variant="ghost"
        >
          View
        </Button>
        <Button
          caps={false}
          className="px-2"
          icon={<FiMessageSquare />}
          onClick={() => onView(lead)}
          size="sm"
          variant="ghost"
        >
          Chat
        </Button>
      </td>
    </tr>
  );
}

LeadRow.propTypes = {
  lead: PropTypes.shape({
    name: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    lookingFor: PropTypes.string.isRequired,
    budget: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  isActive: PropTypes.bool,
  onView: PropTypes.func.isRequired,
  onStatusChange: PropTypes.func.isRequired,
};

export default LeadRow;
