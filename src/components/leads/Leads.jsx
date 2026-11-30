
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  UserRound,
  Phone,
  Mail,
  Building2,
  Eye,
  Search,
  Filter,
  RefreshCw,
  Globe,
  XCircle,
} from "lucide-react";

import api from "../../utils/axios";

const statusStyles = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-yellow-50 text-yellow-700 border-yellow-200",
  visited: "bg-green-50 text-green-700 border-green-200",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Leads = () => {
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  // Fetch all leads
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/leads");

      setLeads(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (err) {
      console.error("Leads API Error:", err);

      setError(
        err.response?.data?.message || "Failed to load leads."
      );

      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Statistics
  const stats = useMemo(() => ({
    total: leads.length,
    new: leads.filter((lead) => lead.status === "new").length,
    contacted: leads.filter((lead) => lead.status === "contacted").length,
    visited: leads.filter((lead) => lead.status === "visited").length,
    closed: leads.filter((lead) => lead.status === "closed").length,
  }), [leads]);

  // Search and filters
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const query = search.toLowerCase();

      const matchesSearch =
        lead.customerName?.toLowerCase().includes(query) ||
        lead.customerEmail?.toLowerCase().includes(query) ||
        lead.customerPhone?.includes(query);

      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;

      const matchesSource =
        sourceFilter === "all" || lead.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [leads, search, statusFilter, sourceFilter]);

  // Open individual lead details page
  const openLeadDetails = (leadId) => {
    navigate(`/admin/leads/${leadId}`);
  };

  const statCards = [
    {
      title: "Total Leads",
      value: stats.total,
      icon: Users,
      color: "bg-[#e9efe8] text-[#244c3a]",
    },
    {
      title: "New Leads",
      value: stats.new,
      icon: UserRound,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Contacted",
      value: stats.contacted,
      icon: Phone,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Visited",
      value: stats.visited,
      icon: Building2,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Closed",
      value: stats.closed,
      icon: XCircle,
      color: "bg-gray-100 text-gray-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f3] p-4 text-[#1c2922] sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">
            Leads Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage all customer enquiries and follow-ups.
          </p>
        </div>

        <button
          onClick={fetchLeads}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#193729] disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Leads
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#244c3a]/10 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold">
                    {loading ? "—" : stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Main Leads Table */}
      <div className="overflow-hidden rounded-2xl border border-[#244c3a]/10 bg-white">

        {/* Table Header */}
        <div className="border-b border-gray-100 p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">
              All Customer Leads
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredLeads.length} enquiries found
            </p>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-3">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-3">
              <Filter size={17} className="text-gray-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                <option value="all">All Status</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="visited">Visited</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-3">
              <Globe size={17} className="text-gray-400" />

              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                <option value="all">All Sources</option>
                <option value="website">Website</option>
                <option value="chatbot">Chatbot</option>
              </select>
            </div>

          </div>
        </div>

        {/* Leads Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">

            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70">
                {[
                  "Customer",
                  "Contact",
                  "Interested Property",
                  "Budget",
                  "Source",
                  "Status",
                  "Date",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-16 text-center text-gray-500">
                    Loading leads...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-16 text-center">
                    <Users size={32} className="mx-auto text-gray-300" />

                    <p className="mt-3 font-medium text-gray-600">
                      No leads found
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead._id}
                    className="border-b border-gray-100 hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <button
                        onClick={() => openLeadDetails(lead._id)}
                        className="text-left font-medium text-gray-800 hover:text-[#244c3a] hover:underline"
                      >
                        {lead.customerName}
                      </button>

                      <p className="mt-1 text-xs text-gray-500">
                        ID: {lead._id.slice(-8)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <a
                        href={`tel:${lead.customerPhone}`}
                        className="block text-sm text-gray-700 hover:text-[#244c3a]"
                      >
                        {lead.customerPhone || "N/A"}
                      </a>

                      <p className="mt-1 text-xs text-gray-500">
                        {lead.customerEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {lead.projectInterested?.propertyName || "Not specified"}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-700">
                      {lead.budget || "N/A"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium capitalize text-gray-600">
                        {lead.source || "Unknown"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                          statusStyles[lead.status] || ""
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {formatDate(lead.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => openLeadDetails(lead._id)}
                        className="rounded-lg p-2 text-[#244c3a] hover:bg-[#e9efe8]"
                        title="View details"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
