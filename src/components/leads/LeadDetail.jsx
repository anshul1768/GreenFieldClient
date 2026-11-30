
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Phone,
  Mail,
  Building2,
  IndianRupee,
  Globe,
  MessageCircle,
  CalendarDays,
  Clock,
  CheckCircle2,
  Save,
  RefreshCw,
  UserRound,
  History,
} from "lucide-react";

import api from "../../utils/axios";

const statusStyles = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-yellow-50 text-yellow-700 border-yellow-200",
  visited: "bg-green-50 text-green-700 border-green-200",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
};

const formatDateTime = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const LeadDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [note, setNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  // Fetch individual lead
  const fetchLead = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/api/admin/leads/${id}`);

      setLead(response.data.data);
      setStatus(response.data.data.status);
    } catch (error) {
      console.error("Fetch lead error:", error);
      setLead(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLead();
  }, [id]);

  // Update lead status
  const handleStatusUpdate = async () => {
    if (!status || status === lead.status) return;

    try {
      setUpdatingStatus(true);

      const response = await api.patch(
        `/api/admin/leads/${id}/status`,
        { status }
      );

      setLead((prev) => ({
        ...prev,
        ...response.data.data,
      }));

      alert("Lead status updated successfully!");
    } catch (error) {
      console.error("Status update error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update lead status."
      );

      setStatus(lead.status);
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Add call conversation
  const handleAddNote = async (e) => {
    e.preventDefault();

    if (!note.trim()) {
      return alert("Please enter conversation details.");
    }

    try {
      setSavingNote(true);

      await api.post(`/api/admin/leads/${id}/notes`, {
        note: note.trim(),
      });

      setNote("");

      await fetchLead();

      alert("Conversation saved successfully!");
    } catch (error) {
      console.error("Add note error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to save conversation."
      );
    } finally {
      setSavingNote(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f6f3]">
        <RefreshCw className="animate-spin text-[#244c3a]" size={28} />
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f6f3]">
        <h2 className="text-xl font-semibold text-gray-700">
          Lead not found
        </h2>

        <button
          onClick={() => navigate("/admin/leads")}
          className="mt-4 rounded-xl bg-[#244c3a] px-5 py-3 text-white"
        >
          Back to Leads
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6f3] p-4 text-[#1c2922] sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7">
        <button
          onClick={() => navigate("/admin/leads")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#244c3a]"
        >
          <ArrowLeft size={18} />
          Back to Leads
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold sm:text-3xl">
              Lead Details
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage customer information and follow-ups.
            </p>
          </div>

          <span
            className={`w-fit rounded-full border px-4 py-2 text-sm font-medium capitalize ${
              statusStyles[lead.status] || ""
            }`}
          >
            {lead.status}
          </span>
        </div>
      </div>

      {/* Customer Profile */}
      <div className="mb-6 rounded-2xl border border-[#244c3a]/10 bg-white p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e9efe8] text-[#244c3a]">
            <UserRound size={30} />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              {lead.customerName}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Lead ID: {lead._id}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Created on {formatDateTime(lead.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="mb-6 rounded-2xl border border-[#244c3a]/10 bg-white p-6">
        <h2 className="mb-6 text-lg font-semibold">
          Customer Information
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Phone Number
            </p>

            <a
              href={`tel:${lead.customerPhone}`}
              className="mt-2 flex items-center gap-2 text-sm font-medium text-[#244c3a]"
            >
              <Phone size={16} />
              {lead.customerPhone || "N/A"}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Email Address
            </p>

            <a
              href={`mailto:${lead.customerEmail}`}
              className="mt-2 flex items-center gap-2 break-all text-sm font-medium text-[#244c3a]"
            >
              <Mail size={16} />
              {lead.customerEmail || "N/A"}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Interested Property
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm font-medium">
              <Building2 size={16} />
              {lead.projectInterested?.propertyName || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Customer Budget
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm font-medium">
              <IndianRupee size={16} />
              {lead.budget || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Lead Source
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm font-medium capitalize">
              {lead.source === "chatbot" ? (
                <MessageCircle size={16} />
              ) : (
                <Globe size={16} />
              )}

              {lead.source || "Unknown"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Consent to Contact
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={16} className="text-green-600" />
              {lead.consentToContact ? "Yes" : "No"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Session ID
            </p>

            <p className="mt-2 break-all text-sm">
              {lead.sessionId || "No session"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Last Updated
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm">
              <Clock size={16} />
              {formatDateTime(lead.updatedAt)}
            </p>
          </div>

        </div>

        {/* Quick Contact */}
        <div className="mt-7 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
          {lead.customerPhone && (
            <a
              href={`tel:${lead.customerPhone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#193729]"
            >
              <Phone size={17} />
              Call Customer
            </a>
          )}

          {lead.customerEmail && (
            <a
              href={`mailto:${lead.customerEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Mail size={17} />
              Send Email
            </a>
          )}
        </div>
      </div>

      {/* Status Update */}
      <div className="mb-6 rounded-2xl border border-[#244c3a]/10 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">
          Update Lead Status
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#244c3a] sm:max-w-xs"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="visited">Visited</option>
            <option value="closed">Closed</option>
          </select>

          <button
            onClick={handleStatusUpdate}
            disabled={updatingStatus || status === lead.status}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#193729] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={17} />
            {updatingStatus ? "Updating..." : "Save Status"}
          </button>
        </div>
      </div>

      {/* Add Call Conversation */}
      <div className="mb-6 rounded-2xl border border-[#244c3a]/10 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Add Call Conversation
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Record what happened during your conversation with this customer.
        </p>

        <form onSubmit={handleAddNote} className="mt-5">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={5}
            maxLength={3000}
            placeholder="Example: Customer is interested in 2BHK. Discussed pricing, payment options and possession date. Customer requested a site visit..."
            className="w-full resize-y rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-[#244c3a]"
          />

          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-400">
              {note.length}/3000 characters
            </p>

            <button
              type="submit"
              disabled={savingNote || !note.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244c3a] px-5 py-3 text-sm font-medium text-white hover:bg-[#193729] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={17} />
              {savingNote ? "Saving..." : "Save Conversation"}
            </button>
          </div>
        </form>
      </div>

      {/* Conversation History */}
      <div className="rounded-2xl border border-[#244c3a]/10 bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#e9efe8] p-3 text-[#244c3a]">
            <History size={21} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Conversation History
            </h2>

            <p className="text-sm text-gray-500">
              {lead.callNotes?.length || 0} conversations recorded
            </p>
          </div>
        </div>

        {lead.callNotes?.length > 0 ? (
          <div className="space-y-5">
            {[...lead.callNotes].reverse().map((item, index) => (
              <div
                key={item._id || index}
                className="relative border-l-2 border-[#244c3a]/20 pl-5"
              >
                <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#244c3a]" />

                <div className="rounded-xl bg-[#f5f6f3] p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                    {item.note}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={14} />
                    {formatDateTime(item.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-[#f5f6f3] py-10 text-center">
            <History size={30} className="mx-auto text-gray-300" />

            <p className="mt-3 font-medium text-gray-600">
              No conversations yet
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Your call notes will appear here.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default LeadDetail;
