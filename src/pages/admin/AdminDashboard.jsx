import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  CalendarDays,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  ArrowUpRight,
  Clock,
  Plus,
  MessageCircle,
} from "lucide-react";

import api from "../../utils/axios";

const navigation = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Properties", href: "/admin/properties", icon: Building2 },
  { name: "Leads", href: "/admin/leads", icon: Users },
  { name: "Site Visits", href: "/admin/site-visits", icon: CalendarDays },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    totalProperties: 0,
    totalLeads: 0,
    pendingLeads: 0,
    visitedCustomers:0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Dashboard Statistics
  useEffect(() => {
    const fetchDashboardDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/api/admin/dashboarddetails");

        setDashboardData(response.data.data);
        setLeads(response.data.data.leads);
      } catch (error) {
        console.error("Dashboard API Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load dashboard statistics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardDetails();
  }, []);

  // Dynamic Statistics
  const stats = [
    {
      title: "Total Properties",
      value: dashboardData.totalProperties,
      description: "Listed properties",
      icon: Building2,
    },
    {
      title: "Total Leads",
      value: dashboardData.totalLeads,
      description: "Customer enquiries",
      icon: Users,
    },
    {
      title: "Site Visits",
      value: dashboardData.visitedCustomers,
      description: "Visit requests",
      icon: CalendarDays,
    },
    {
      title: "Pending Leads",
      value: dashboardData.pendingLeads,
      description: "Awaiting follow-up",
      icon: Clock,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f3] text-[#1c2922]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#244c3a]/10 bg-white transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-[#244c3a]/10 px-6">
          <div>
            <h1 className="text-xl font-semibold tracking-[0.15em] text-[#244c3a]">
              GREEN FIELD
            </h1>
            <p className="mt-1 text-[9px] tracking-[0.25em] text-gray-500">
              ADMINISTRATION
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              const active = index === 0;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                    active
                      ? "bg-[#244c3a] text-white shadow-sm"
                      : "text-gray-600 hover:bg-[#e9efe8] hover:text-[#244c3a]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="border-t border-[#244c3a]/10 p-4">
          <a
            href="/admin/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 transition hover:bg-[#e9efe8] hover:text-[#244c3a]"
          >
            <Settings size={19} />
            Settings
          </a>

          <div className="mt-4 rounded-2xl bg-[#f5f6f3] p-4">
            <p className="text-sm font-semibold text-[#244c3a]">
              Green Field Realty
            </p>
            <p className="mt-1 text-xs text-gray-500">Admin Management Panel</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen md:ml-72">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#244c3a]/10 bg-white/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#244c3a] hover:bg-[#e9efe8] md:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm text-gray-500">Welcome back</p>
              <h2 className="text-lg font-semibold sm:text-xl">
                Dashboard Overview
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search */}
            <button className="hidden rounded-full border border-gray-200 p-2.5 text-gray-500 transition hover:bg-gray-50 sm:flex">
              <Search size={19} />
            </button>

            {/* Notifications */}
            <button className="relative rounded-full border border-gray-200 p-2.5 text-gray-500 transition hover:bg-gray-50">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#244c3a]" />
            </button>

            {/* Admin Profile */}
            <div className="flex items-center gap-3 border-l border-gray-200 pl-3 sm:pl-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#244c3a] text-sm font-semibold text-white">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">
          {/* Page Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Overview
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Here's what's happening with your real estate business.
              </p>
            </div>

            <a
              href="/admin/create-property"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142e23]"
            >
              <Plus size={18} />
              Add Property
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#244c3a]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                        {loading ? (
                          <span className="inline-block h-9 w-12 animate-pulse rounded bg-gray-200" />
                        ) : error ? (
                          "—"
                        ) : (
                          stat.value
                        )}
                      </h3>

                      <p className="mt-2 text-xs text-gray-400">
                        {stat.description}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#e9efe8] p-3 text-[#244c3a]">
                      <Icon size={21} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* API Error */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Content Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Recent Leads */}
            <div className="overflow-hidden rounded-2xl border border-[#244c3a]/10 bg-white xl:col-span-2">
              <div className="flex items-center justify-between border-b border-gray-100 p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-semibold">Recent Leads</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Latest customer enquiries
                  </p>
                </div>

                <a
                  href="/admin/leads"
                  className="flex items-center gap-1 text-sm font-medium text-[#244c3a] hover:underline"
                >
                  View All
                  <ArrowUpRight size={16} />
                </a>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/70">
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Customer
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Property
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Status
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Date
                      </th>
                    </tr>
                  </thead>

                  <tbody>
  {leads.length > 0 ? (
    leads.slice(0, 5).map((lead) => (
      <tr
        key={lead._id}
        className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
      >
        {/* Customer */}
        <td className="px-6 py-4">
          <p className="font-medium text-gray-800">
            {lead.customerName}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {lead.customerEmail}
          </p>
        </td>

        {/* Property */}
<td className="px-6 py-4">
  <p className="text-sm font-medium text-gray-700">
    {lead.projectInterested?.propertyName || "Not specified"}
  </p>

  <p className="mt-1 text-xs text-gray-500">
    Budget: {lead.budget || "Not specified"}
  </p>
</td>

        {/* Status */}
        <td className="px-6 py-4">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              lead.status === "visited"
                ? "bg-green-100 text-green-700"
                : lead.status === "new"
                ? "bg-blue-100 text-blue-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {lead.status}
          </span>
        </td>

        {/* Date */}
        <td className="px-6 py-4 text-sm text-gray-500">
          {new Date(lead.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4" className="px-6 py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e9efe8] text-[#244c3a]">
          <Users size={22} />
        </div>

        <p className="mt-4 font-medium text-gray-700">
          No leads to display
        </p>

        <p className="mt-1 text-sm text-gray-400">
          New enquiries will appear here.
        </p>
      </td>
    </tr>
  )}
</tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl border border-[#244c3a]/10 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-semibold">Quick Actions</h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your business quickly
              </p>

              <div className="mt-6 space-y-3">
                {/* Add Property */}
                <a
                  href="/admin/properties/create"
                  className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-[#244c3a]/30 hover:bg-[#f5f6f3]"
                >
                  <div className="rounded-lg bg-[#e9efe8] p-2.5 text-[#244c3a]">
                    <Building2 size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold">Add Property</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Create a new listing
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-gray-400" />
                </a>

                {/* Manage Leads */}
                <a
                  href="/admin/leads"
                  className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-[#244c3a]/30 hover:bg-[#f5f6f3]"
                >
                  <div className="rounded-lg bg-[#e9efe8] p-2.5 text-[#244c3a]">
                    <Users size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold">Manage Leads</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Follow up with customers
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-gray-400" />
                </a>

                {/* Site Visits */}
                <a
                  href="/admin/site-visits"
                  className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-[#244c3a]/30 hover:bg-[#f5f6f3]"
                >
                  <div className="rounded-lg bg-[#e9efe8] p-2.5 text-[#244c3a]">
                    <CalendarDays size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold">Site Visits</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Manage visit schedules
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-gray-400" />
                </a>
              </div>

              {/* Support */}
              <div className="mt-6 rounded-xl bg-[#244c3a] p-4 text-white">
                <div className="flex items-center gap-2">
                  <MessageCircle size={18} />
                  <p className="text-sm font-semibold">Need assistance?</p>
                </div>

                <p className="mt-2 text-xs leading-5 text-white/70">
                  Contact your technical support team for dashboard assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 border-t border-[#244c3a]/10 py-6 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Green Field Real Estate. All rights
            reserved.
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
