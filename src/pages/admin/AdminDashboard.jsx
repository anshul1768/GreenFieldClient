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
  Award,
  MessageSquareQuote,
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
    visitedCustomers: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <div className="min-h-screen bg-[#11110F] text-[#F5F0E6]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#33312A] bg-[#151512] transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-[#33312A] px-6">
          <div>
            <h1 className="text-xl font-semibold tracking-[0.15em] text-[#D6B875]">
              GREEN FIELDS
            </h1>
            <p className="mt-1 text-[9px] tracking-[0.25em] text-[#A6A39A]">
              ADMINISTRATION
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-[#A6A39A] transition hover:bg-[#25241F] hover:text-white md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#77746B]">
            Workspace
          </p>

          <nav className="space-y-2">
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
                      ? "border border-[#C5A15A]/20 bg-[#C5A15A]/10 text-[#D6B875]"
                      : "text-[#A6A39A] hover:bg-[#25241F] hover:text-[#F5F0E6]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C5A15A]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="border-t border-[#33312A] p-4">
          <a
            href="/admin/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#A6A39A] transition hover:bg-[#25241F] hover:text-[#D6B875]"
          >
            <Settings size={19} />
            Settings
          </a>

          <div className="mt-4 rounded-2xl border border-[#33312A] bg-[#1C1B17] p-4">
            <p className="text-sm font-semibold text-[#D6B875]">
              Green Field Firozabad.
            </p>
            <p className="mt-1 text-xs text-[#A6A39A]">
              Admin Management Panel
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen md:ml-72">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#33312A] bg-[#151512]/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#D6B875] transition hover:bg-[#25241F] md:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm text-[#A6A39A]">Welcome back</p>
              <h2 className="text-lg font-semibold text-[#F5F0E6] sm:text-xl">
                Dashboard Overview
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search */}
            <button className="hidden rounded-full border border-[#33312A] p-2.5 text-[#A6A39A] transition hover:border-[#C5A15A]/40 hover:bg-[#25241F] hover:text-[#D6B875] sm:flex">
              <Search size={19} />
            </button>

            {/* Notifications */}
            <button className="relative rounded-full border border-[#33312A] p-2.5 text-[#A6A39A] transition hover:border-[#C5A15A]/40 hover:bg-[#25241F] hover:text-[#D6B875]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A15A]" />
            </button>

            {/* Admin Profile */}
            <div className="flex items-center gap-3 border-l border-[#33312A] pl-3 sm:pl-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A15A]/40 bg-[#C5A15A]/10 text-sm font-semibold text-[#D6B875]">
                A
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-[#F5F0E6]">Admin</p>
                <p className="text-xs text-[#A6A39A]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">
          {/* Page Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#F5F0E6] sm:text-3xl">
                Overview
              </h1>

              <p className="mt-2 text-sm text-[#A6A39A]">
                Here's what's happening with your real estate business.
              </p>
            </div>

            <a
              href="/admin/create-property"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-[#17150F] transition hover:bg-[#D6B875]"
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
                  className="rounded-2xl border border-[#33312A] bg-[#1C1B17] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.2)]"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#A6A39A]">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F0E6]">
                        {loading ? (
                          <span className="inline-block h-9 w-12 animate-pulse rounded bg-[#33312A]" />
                        ) : error ? (
                          "—"
                        ) : (
                          stat.value
                        )}
                      </h3>

                      <p className="mt-2 text-xs text-[#77746B]">
                        {stat.description}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-3 text-[#D6B875]">
                      <Icon size={21} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* API Error */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Content Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Recent Leads */}
            <div className="overflow-hidden rounded-2xl border border-[#33312A] bg-[#1C1B17] xl:col-span-2">
              <div className="flex items-center justify-between border-b border-[#33312A] p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-semibold text-[#F5F0E6]">
                    Recent Leads
                  </h2>
                  <p className="mt-1 text-sm text-[#A6A39A]">
                    Latest customer enquiries
                  </p>
                </div>

                <a
                  href="/admin/leads"
                  className="flex items-center gap-1 text-sm font-medium text-[#D6B875] transition hover:text-[#F5F0E6]"
                >
                  View All
                  <ArrowUpRight size={16} />
                </a>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="border-b border-[#33312A] bg-[#151512]">
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#A6A39A]">
                        Customer
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#A6A39A]">
                        Property
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#A6A39A]">
                        Status
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#A6A39A]">
                        Date
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {leads.length > 0 ? (
                      leads.slice(0, 5).map((lead) => (
                        <tr
                          key={lead._id}
                          className="border-b border-[#33312A] last:border-0 transition hover:bg-[#25241F]"
                        >
                          <td className="px-6 py-4">
                            <p className="font-medium text-[#F5F0E6]">
                              {lead.customerName}
                            </p>
                            <p className="mt-1 text-xs text-[#A6A39A]">
                              {lead.customerEmail}
                            </p>
                          </td>

                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-[#E5DFD1]">
                              {lead.projectInterested?.propertyName ||
                                "Not specified"}
                            </p>

                            <p className="mt-1 text-xs text-[#A6A39A]">
                              Budget: {lead.budget || "Not specified"}
                            </p>
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                lead.status === "visited"
                                  ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                  : lead.status === "new"
                                    ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                                    : "border border-[#C5A15A]/20 bg-[#C5A15A]/10 text-[#D6B875]"
                              }`}
                            >
                              {lead.status}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-[#A6A39A]">
                            {new Date(lead.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="px-6 py-16 text-center">
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A15A]/20 bg-[#C5A15A]/10 text-[#D6B875]">
                            <Users size={22} />
                          </div>

                          <p className="mt-4 font-medium text-[#F5F0E6]">
                            No leads to display
                          </p>

                          <p className="mt-1 text-sm text-[#77746B]">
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
            <div className="rounded-2xl border border-[#33312A] bg-[#1C1B17] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#F5F0E6]">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-[#A6A39A]">
                Manage your business quickly
              </p>

              <div className="mt-6 space-y-3">
                {/* Add Property */}
                <a
                  href="/admin/create-property"
                  className="flex items-center gap-3 rounded-xl border border-[#33312A] p-4 transition hover:border-[#C5A15A]/40 hover:bg-[#25241F]"
                >
                  <div className="rounded-lg border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-2.5 text-[#D6B875]">
                    <Building2 size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#F5F0E6]">
                      Add Property
                    </p>
                    <p className="mt-1 text-xs text-[#A6A39A]">
                      Create a new listing
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-[#77746B]" />
                </a>

                {/* Manage Leads */}
                <a
                  href="/admin/leads"
                  className="flex items-center gap-3 rounded-xl border border-[#33312A] p-4 transition hover:border-[#C5A15A]/40 hover:bg-[#25241F]"
                >
                  <div className="rounded-lg border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-2.5 text-[#D6B875]">
                    <Users size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#F5F0E6]">
                      Manage Leads
                    </p>
                    <p className="mt-1 text-xs text-[#A6A39A]">
                      Follow up with customers
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-[#77746B]" />
                </a>

                {/* Site Visits */}
                <a
                  href="/admin/site-visits"
                  className="flex items-center gap-3 rounded-xl border border-[#33312A] p-4 transition hover:border-[#C5A15A]/40 hover:bg-[#25241F]"
                >
                  <div className="rounded-lg border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-2.5 text-[#D6B875]">
                    <CalendarDays size={19} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#F5F0E6]">
                      Site Visits
                    </p>
                    <p className="mt-1 text-xs text-[#A6A39A]">
                      Manage visit schedules
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-[#77746B]" />
                </a>

{/* Add Award */}
<a
  href="/admin/create-awards"
  className="flex items-center gap-3 rounded-xl border border-[#33312A] p-4 transition hover:border-[#C5A15A]/40 hover:bg-[#25241F]"
>
  <div className="rounded-lg border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-2.5 text-[#D6B875]">
    <Award size={19} />
  </div>

  <div className="flex-1">
    <p className="text-sm font-semibold text-[#F5F0E6]">
      Add Award
    </p>
    <p className="mt-1 text-xs text-[#A6A39A]">
      Showcase a new achievement
    </p>
  </div>

  <ArrowUpRight size={17} className="text-[#77746B]" />
</a>

{/* Add Testimonial */}
<a
  href="/admin/create-testimonial"
  className="flex items-center gap-3 rounded-xl border border-[#33312A] p-4 transition hover:border-[#C5A15A]/40 hover:bg-[#25241F]"
>
  <div className="rounded-lg border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-2.5 text-[#D6B875]">
    <MessageSquareQuote size={19} />
  </div>

  <div className="flex-1">
    <p className="text-sm font-semibold text-[#F5F0E6]">
      Add Testimonial
    </p>
    <p className="mt-1 text-xs text-[#A6A39A]">
      Add a customer experience
    </p>
  </div>

  <ArrowUpRight size={17} className="text-[#77746B]" />
</a>

              </div>

              {/* Support */}
              <div className="mt-6 rounded-xl border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-4">
                <div className="flex items-center gap-2 text-[#D6B875]">
                  <MessageCircle size={18} />
                  <p className="text-sm font-semibold">Need assistance?</p>
                </div>

                <p className="mt-2 text-xs leading-5 text-[#A6A39A]">
                  Contact your technical support team for dashboard assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 border-t border-[#33312A] py-6 text-center text-xs text-[#77746B]">
            © {new Date().getFullYear()} Green Field Real Estate. All rights
            reserved.
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
