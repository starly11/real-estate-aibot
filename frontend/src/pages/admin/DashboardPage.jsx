import { useEffect, useState } from 'react';
import { FiCheckCircle, FiPhoneCall, FiUsers, FiUserPlus } from 'react-icons/fi';
import AdminLayout from '../../components/layout/AdminLayout';
import AdminStatCard from '../../components/admin/AdminStatCard';
import LeadsTable from '../../components/admin/LeadsTable';
import ConversationPanel from '../../components/admin/ConversationPanel';
import { API } from '../../config/api';

export function DashboardPage() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, closed: 0 });
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);

  const token = localStorage.getItem('adminToken');

  const fetchLeads = async () => {
    if (!token) return;
    const response = await fetch(`${API.leads}?page=${page}&limit=20`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    setLeads(data.leads || []);
    setStats(data.stats || { total: 0, new: 0, contacted: 0, closed: 0 });
    setPagination(data.pagination || null);
  };

  useEffect(() => {
    fetchLeads();
  }, [page]);

  const handleSelectLead = async (leadId) => {
    if (!token) return;
    setSelectedLeadId(leadId);
    const response = await fetch(`${API.leads}/${leadId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    const conversation = data.conversation?.messages || [];
    setSelectedLead({
      ...data.lead,
      conversation: conversation.map((message) => ({
        role: message.role,
        text: message.text,
        time: new Date(message.timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })),
    });
  };

  const handleStatusCycle = async (leadId) => {
    const order = ['new', 'contacted', 'closed', 'not_interested'];
    const current = leads.find((lead) => lead._id === leadId)?.status || 'new';
    const next = order[(order.indexOf(current) + 1) % order.length];

    if (!token) return;
    const response = await fetch(`${API.leads}/${leadId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: next }),
    });

    if (response.ok) {
      setLeads((currentLeads) =>
        currentLeads.map((lead) => (lead._id === leadId ? { ...lead, status: next } : lead)),
      );
    }
  };

  return (
    <AdminLayout>
      <div className="grid gap-6 lg:grid-cols-4">
        <AdminStatCard icon={<FiUsers size={28} />} label="Total Leads" value={stats.total} />
        <AdminStatCard icon={<FiUserPlus size={28} />} label="New Today" value={stats.today || 0} />
        <AdminStatCard icon={<FiPhoneCall size={28} />} label="Contacted" value={stats.contacted} />
        <AdminStatCard icon={<FiCheckCircle size={28} />} label="Closed Deals" value={stats.closed} />
      </div>
      <LeadsTable
        className="mt-10"
        leads={leads}
        onSelect={handleSelectLead}
        onStatusChange={handleStatusCycle}
        selectedLeadId={selectedLeadId}
      />
      <ConversationPanel
        lead={selectedLead}
        onClose={() => {
          setSelectedLeadId(null);
          setSelectedLead(null);
        }}
      />
    </AdminLayout>
  );
}

export default DashboardPage;
