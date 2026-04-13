import { useMemo, useState } from 'react';
import { mockLeads } from '../data/mockLeads';

export function useLeads() {
  const [leads, setLeads] = useState(mockLeads);
  const [selectedLeadId, setSelectedLeadId] = useState(null);

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  const stats = useMemo(() => {
    const total = leads.length;
    const newToday = leads.filter((lead) => lead.status === 'new').length;
    const contacted = leads.filter((lead) => lead.status === 'contacted').length;
    const closed = leads.filter((lead) => lead.status === 'closed').length;

    return { total, newToday, contacted, closed };
  }, [leads]);

  const updateLeadStatus = (leadId, status) => {
    setLeads((currentLeads) =>
      currentLeads.map((lead) => (lead.id === leadId ? { ...lead, status } : lead)),
    );
  };

  const cycleLeadStatus = (leadId) => {
    const order = ['new', 'contacted', 'closed', 'not_interested'];
    setLeads((currentLeads) =>
      currentLeads.map((lead) => {
        if (lead.id !== leadId) return lead;
        const currentIndex = order.indexOf(lead.status);
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % order.length;
        return { ...lead, status: order[nextIndex] };
      }),
    );
  };

  return {
    leads,
    selectedLead,
    selectedLeadId,
    setSelectedLeadId,
    stats,
    updateLeadStatus,
    cycleLeadStatus,
  };
}

export default useLeads;
