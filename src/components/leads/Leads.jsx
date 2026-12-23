
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  UserRound,
  Phone,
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
  new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  contacted: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  visited: "bg-green-500/10 text-green-400 border-green-500/20",
  closed: "bg-gray-500/10 text-gray-400 border-gray-500/20",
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

  const stats = useMemo(() => ({
    total: leads.length,
    new: leads.filter((lead) => lead.status === "new").length,
    contacted: leads.filter((lead) => lead.status === "contacted").length,
    visited: leads.filter((lead) => lead.status === "visited").length,
    closed: leads.filter((lead) => lead.status === "closed").length,
  }), [leads]);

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

  const openLeadDetails = (leadId) => {
    navigate(`/admin/leads/${leadId}`);
  };

  const statCards = [
    {
      title: "Total Leads",
      value: stats.total,
      icon: Users,
    },
    {
      title: "New Leads",
      value: stats.new,
      icon: UserRound,
    },
    {
      title: "Contacted",
      value: stats.contacted,
      icon: Phone,
    },
    {
      title: "Visited",
      value: stats.visited,
      icon: Building2,
    },
    {
      title: "Closed",
      value: stats.closed,
      icon: XCircle,
    },
  ];

  const inputStyle =
    "w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500";

  return (
    <div className="min-h-screen bg-[#101010] p-4 text-[#F5F5F5] sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-wide sm:text-3xl">
            Leads Management
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage customer enquiries and follow-ups.
          </p>
        </div>

        <button
          onClick={fetchLeads}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C5A15A]/40 bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#D6B875] hover:shadow-[0_0_20px_rgba(197,161,90,0.2)] disabled:opacity-60"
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
              className="group rounded-2xl border border-[#2A2A2A] bg-[#171717] p-5 transition-all duration-300 hover:border-[#C5A15A]/50 hover:shadow-[0_0_20px_rgba(197,161,90,0.06)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold text-white">
                    {loading ? "—" : stat.value}
                  </h2>
                </div>

                <div className="rounded-xl border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-3 text-[#C5A15A] transition-colors group-hover:bg-[#C5A15A]/20">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Main Leads Table */}
      <div className="overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#171717]">

        {/* Table Header */}
        <div className="border-b border-[#2A2A2A] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              All Customer Leads
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {filteredLeads.length} enquiries found
            </p>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#333] bg-[#101010] px-3 py-3 transition-colors focus-within:border-[#C5A15A]/60">
              <Search size={18} className="shrink-0 text-[#C5A15A]" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone..."
                className={inputStyle}
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#333] bg-[#101010] px-3 py-3 transition-colors focus-within:border-[#C5A15A]/60">
              <Filter size={17} className="shrink-0 text-[#C5A15A]" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${inputStyle} cursor-pointer`}
              >
                <option className="bg-[#171717]" value="all">All Status</option>
                <option className="bg-[#171717]" value="new">New</option>
                <option className="bg-[#171717]" value="contacted">Contacted</option>
                <option className="bg-[#171717]" value="visited">Visited</option>
                <option className="bg-[#171717]" value="closed">Closed</option>
              </select>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#333] bg-[#101010] px-3 py-3 transition-colors focus-within:border-[#C5A15A]/60">
              <Globe size={17} className="shrink-0 text-[#C5A15A]" />

              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className={`${inputStyle} cursor-pointer`}
              >
                <option className="bg-[#171717]" value="all">All Sources</option>
                <option className="bg-[#171717]" value="website">Website</option>
                <option className="bg-[#171717]" value="chatbot">Chatbot</option>
              </select>
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">

            <thead>
              <tr className="border-b border-[#2A2A2A] bg-[#1D1D1D]">
                {[
                  "Customer",
                  "Contact",
                  "Budget",
                  "Source",
                  "Status",
                  "Date",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#C5A15A]"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center text-gray-400">
                    Loading leads...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center">
                    <Users size={32} className="mx-auto text-gray-600" />

                    <p className="mt-3 font-medium text-gray-300">
                      No leads found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead._id}
                    className="border-b border-[#2A2A2A] transition-colors duration-200 hover:bg-[#202020]"
                  >
                    {/* Customer */}
                    <td className="px-5 py-4">
                      <button
                        onClick={() => openLeadDetails(lead._id)}
                        className="text-left font-medium text-white transition-colors hover:text-[#C5A15A] hover:underline"
                      >
                        {lead.customerName || "Unknown"}
                      </button>

                      <p className="mt-1 text-xs text-gray-500">
                        ID: {lead._id?.slice(-8)}
                      </p>
                    </td>

                    {/* Contact */}
                    <td className="px-5 py-4">
                      <a
                        href={`tel:${lead.customerPhone || ""}`}
                        className="block text-sm text-gray-300 transition-colors hover:text-[#C5A15A]"
                      >
                        {lead.customerPhone || "N/A"}
                      </a>

                      <p className="mt-1 text-xs text-gray-500">
                        {lead.customerEmail || "Email not provided"}
                      </p>
                    </td>

                    {/* Budget */}
                    <td className="px-5 py-4 text-sm text-gray-300">
                      {lead.budget || "N/A"}
                    </td>

                    {/* Source */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg border border-[#333] bg-[#222] px-2.5 py-1 text-xs font-medium capitalize text-gray-300">
                        {lead.source || "Unknown"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${
                          statusStyles[lead.status] || "border-gray-700 text-gray-400"
                        }`}
                      >
                        {lead.status || "Unknown"}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 text-sm text-gray-400">
                      {formatDate(lead.createdAt)}
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4">
                      <button
                        onClick={() => openLeadDetails(lead._id)}
                        className="rounded-lg border border-[#C5A15A]/20 p-2 text-[#C5A15A] transition-all hover:border-[#C5A15A]/50 hover:bg-[#C5A15A]/10"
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
