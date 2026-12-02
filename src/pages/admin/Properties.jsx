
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
  Trash2,
} from "lucide-react";

import api from "../../utils/axios";

const statusStyles = {
  Available: "bg-green-50 text-green-700 border-green-200",
  "Not available": "bg-red-50 text-red-700 border-red-200",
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
      color: "bg-[#e9efe8] text-[#244c3a]",
    },
    {
      title: "Available",
      value: stats.available,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Not Available",
      value: stats.unavailable,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Property Types",
      value: stats.types,
      icon: Home,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  const openProperty = (id) => {
    navigate(`/admin/properties/${id}`);
  };

  const editProperty = (id) => {
    navigate(`/admin/properties/${id}/edit`);
  };

  return (
    <div className="min-h-screen bg-[#f5f6f3] p-4 text-[#1c2922] sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">
            Properties Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage all your real estate properties in one place.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={fetchProperties}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#244c3a]/20 bg-white px-5 py-3 text-sm font-medium text-[#244c3a] hover:bg-[#e9efe8] disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={() => navigate("/admin/create-property")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#193729]"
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

      {/* Properties Table */}
      <div className="overflow-hidden rounded-2xl border border-[#244c3a]/10 bg-white">

        {/* Table Header */}
        <div className="border-b border-gray-100 p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">
              All Properties
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredProperties.length} properties found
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
                placeholder="Search property or location..."
                className="w-full text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-3">
              <Filter size={17} className="text-gray-400" />

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                <option value="all">All Property Types</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-3">
              <Building2 size={17} className="text-gray-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                <option value="all">All Status</option>
                <option value="Available">Available</option>
                <option value="Not available">Not Available</option>
              </select>
            </div>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">

            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70">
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
                  <td colSpan="7" className="py-16 text-center text-gray-500">
                    Loading properties...
                  </td>
                </tr>
              ) : filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center">
                    <Building2
                      size={34}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-3 font-medium text-gray-600">
                      No properties found
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProperties.map((property) => (
                  <tr
                    key={property._id}
                    className="border-b border-gray-100 hover:bg-gray-50/70"
                  >
                    {/* Property */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.propertyThumbnail?.url}
                          alt={property.propertyName}
                          className="h-14 w-16 rounded-lg border border-gray-100 object-cover"
                        />

                        <div>
                          <button
                            onClick={() => openProperty(property._id)}
                            className="text-left text-sm font-medium text-gray-800 hover:text-[#244c3a] hover:underline"
                          >
                            {property.propertyName}
                          </button>

                          <p className="mt-1 text-xs text-gray-400">
                            ID: {property._id?.slice(-8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <MapPin size={15} className="shrink-0 text-gray-400" />
                        {property.propertyLocation || "N/A"}
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                        {property.propertyType || "N/A"}
                      </span>
                    </td>

                    {/* Size */}
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {property.propertySize || "N/A"}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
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
                          statusStyles[property.status] || "bg-gray-100 text-gray-600 border-gray-200"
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
                          className="rounded-lg p-2 text-[#244c3a] hover:bg-[#e9efe8]"
                          title="View property"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => editProperty(property._id)}
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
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
