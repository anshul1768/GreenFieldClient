import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  Home,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  RefreshCw,
  Plus,
  MapPin,
  IndianRupee,
  Eye,
  Pencil,
} from "lucide-react";

import api from "../../utils/axios";

const statusStyles = {
  Available: "bg-emerald-950/40 text-emerald-400 border-emerald-900/60",
  "Not available": "bg-red-950/40 text-red-400 border-red-900/60",
};

const formatPrice = (price) => {
  if (price === undefined || price === null) return "Price on request";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

const Properties = () => {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch properties
  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/properties");

      setProperties(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (err) {
      console.error("Properties API Error:", err);

      setError(
        err.response?.data?.message || "Failed to load properties."
      );

      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Statistics
  const stats = useMemo(() => ({
    total: properties.length,
    available: properties.filter(
      (property) => property.status === "Available"
    ).length,
    unavailable: properties.filter(
      (property) => property.status === "Not available"
    ).length,
    types: new Set(properties.map((property) => property.propertyType)).size,
  }), [properties]);

  // Search and filters
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const query = search.toLowerCase();

      const matchesSearch =
        property.propertyName?.toLowerCase().includes(query) ||
        property.propertyLocation?.toLowerCase().includes(query);

      const matchesType =
        typeFilter === "all" ||
        property.propertyType === typeFilter;

      const matchesStatus =
        statusFilter === "all" ||
        property.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [properties, search, typeFilter, statusFilter]);

  const statCards = [
    {
      title: "Total Properties",
      value: stats.total,
      icon: Building2,
      color: "bg-[#2A261D] text-[#C5A15A]",
    },
    {
      title: "Available",
      value: stats.available,
      icon: CheckCircle2,
      color: "bg-emerald-950/40 text-emerald-400",
    },
    {
      title: "Not Available",
      value: stats.unavailable,
      icon: XCircle,
      color: "bg-red-950/40 text-red-400",
    },
    {
      title: "Property Types",
      value: stats.types,
      icon: Home,
      color: "bg-[#25251F] text-[#B7B09F]",
    },
  ];

  const openProperty = (id) => {
    navigate(`/admin/properties/${id}`);
  };

  const editProperty = (id) => {
    navigate(`/admin/properties/${id}/edit`);
  };

  return (
    <div className="min-h-screen bg-[#11110F] p-4 text-[#F5F0E6] sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">
            Properties Management
          </h1>

          <p className="mt-2 text-sm text-[#A6A39A]">
            Manage all your real estate properties in one place.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={fetchProperties}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#3A3529] bg-[#1C1B17] px-5 py-3 text-sm font-medium text-[#C5A15A] transition hover:bg-[#29271F] disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={() => navigate("/admin/create-property")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-[#11110F] transition hover:bg-[#D6B875]"
          >
            <Plus size={18} />
            Add New Property
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#3A3529] bg-[#1C1B17] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#A6A39A]">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold text-[#F5F0E6]">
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
        <div className="mb-5 rounded-xl border border-red-900/60 bg-red-950/30 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Properties Table */}
      <div className="overflow-hidden rounded-2xl border border-[#3A3529] bg-[#1C1B17]">

        {/* Table Header */}
        <div className="border-b border-[#33312A] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              All Properties
            </h2>

            <p className="mt-1 text-sm text-[#A6A39A]">
              {filteredProperties.length} properties found
            </p>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

            <div className="flex items-center gap-2 rounded-xl border border-[#3A3529] bg-[#151512] px-3 py-3 focus-within:border-[#C5A15A]">
              <Search size={18} className="text-[#8F8A7F]" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search property or location..."
                className="w-full bg-transparent text-sm text-[#F5F0E6] outline-none placeholder:text-[#777267]"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#3A3529] bg-[#151512] px-3 py-3 focus-within:border-[#C5A15A]">
              <Filter size={17} className="text-[#8F8A7F]" />

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-transparent text-sm text-[#F5F0E6] outline-none"
              >
                <option className="bg-[#151512]" value="all">All Property Types</option>
                <option className="bg-[#151512]" value="Apartment">Apartment</option>
                <option className="bg-[#151512]" value="Villa">Villa</option>
                <option className="bg-[#151512]" value="House">House</option>
                <option className="bg-[#151512]" value="Plot">Plot</option>
                <option className="bg-[#151512]" value="Commercial">Commercial</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#3A3529] bg-[#151512] px-3 py-3 focus-within:border-[#C5A15A]">
              <Building2 size={17} className="text-[#8F8A7F]" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-transparent text-sm text-[#F5F0E6] outline-none"
              >
                <option className="bg-[#151512]" value="all">All Status</option>
                <option className="bg-[#151512]" value="Available">Available</option>
                <option className="bg-[#151512]" value="Not available">Not Available</option>
              </select>
            </div>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">

            <thead>
              <tr className="border-b border-[#33312A] bg-[#22211C]">
                {[
                  "Property",
                  "Location",
                  "Type",
                  "Size",
                  "Price",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-[#A6A39A]"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center text-[#A6A39A]">
                    Loading properties...
                  </td>
                </tr>
              ) : filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center">
                    <Building2
                      size={34}
                      className="mx-auto text-[#625D52]"
                    />

                    <p className="mt-3 font-medium text-[#D8D1C3]">
                      No properties found
                    </p>

                    <p className="mt-1 text-sm text-[#8F8A7F]">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProperties.map((property) => (
                  <tr
                    key={property._id}
                    className="border-b border-[#33312A] transition hover:bg-[#24231D]"
                  >
                    {/* Property */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.propertyThumbnail?.url}
                          alt={property.propertyName}
                          className="h-14 w-16 rounded-lg border border-[#3A3529] object-cover"
                        />

                        <div>
                          <button
                            onClick={() => openProperty(property._id)}
                            className="text-left text-sm font-medium text-[#F5F0E6] transition hover:text-[#D6B875] hover:underline"
                          >
                            {property.propertyName}
                          </button>

                          <p className="mt-1 text-xs text-[#8F8A7F]">
                            ID: {property._id?.slice(-8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-[#C4BFB2]">
                        <MapPin size={15} className="shrink-0 text-[#8F8A7F]" />
                        {property.propertyLocation || "N/A"}
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg border border-[#3A3529] bg-[#25241E] px-2.5 py-1 text-xs font-medium text-[#C4BFB2]">
                        {property.propertyType || "N/A"}
                      </span>
                    </td>

                    {/* Size */}
                    <td className="px-5 py-4 text-sm text-[#C4BFB2]">
                      {property.propertySize || "N/A"}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-sm font-medium text-[#D6B875]">
                        <IndianRupee size={14} />
                        {property.propertyPrice != null
                          ? Number(property.propertyPrice).toLocaleString("en-IN")
                          : "On request"}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          statusStyles[property.status] || "bg-[#25241E] text-[#A6A39A] border-[#3A3529]"
                        }`}
                      >
                        {property.status || "Unknown"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openProperty(property._id)}
                          className="rounded-lg p-2 text-[#C5A15A] transition hover:bg-[#2A261D] hover:text-[#D6B875]"
                          title="View property"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => editProperty(property._id)}
                          className="rounded-lg p-2 text-sky-400 transition hover:bg-sky-950/30"
                          title="Edit property"
                        >
                          <Pencil size={18} />
                        </button>
                      </div>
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

export default Properties;