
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
  Trash2,
} from "lucide-react";

import api from "../../utils/axios";

const statusStyles = {
  new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  contacted: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  visited: "bg-green-500/10 text-green-400 border-green-500/20",
  closed: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

const cardStyle =
  "rounded-2xl border border-[#C5A15A]/15 bg-[#171717] p-5 sm:p-6 shadow-xl shadow-black/10";

const labelStyle =
  "text-xs font-semibold uppercase tracking-wider text-zinc-500";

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

  const [deletingLead, setDeletingLead] = useState(false);

  // Fetch Lead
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

  // Update Lead Status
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

  // Add Conversation Note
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

  // Delete Lead
  const handleDeleteLead = async () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete lead "${lead.customerName}"?\n\nThis action cannot be undone.`
    );

    if (!confirmDelete) return;

    try {
      setDeletingLead(true);

      await api.delete(`/api/admin/leads/${id}/delete`);

      alert("Lead deleted successfully!");

      navigate("/admin/leads", { replace: true });
    } catch (error) {
      console.error("Delete lead error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete lead."
      );
    } finally {
      setDeletingLead(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101010]">
        <RefreshCw
          className="animate-spin text-[#C5A15A]"
          size={30}
        />
      </div>
    );
  }

  // Lead Not Found
  if (!lead) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#101010] text-white">
        <h2 className="text-xl font-semibold">
          Lead not found
        </h2>

        <button
          onClick={() => navigate("/admin/leads")}
          className="mt-4 rounded-xl bg-[#C5A15A] px-5 py-3 font-semibold text-black transition hover:bg-[#d6b875]"
        >
          Back to Leads
        </button>
      </div>
    );
  }

  // Information Item
  const infoItem = (label, icon, value, extraClass = "") => (
    <div className="min-w-0">
      <p className={labelStyle}>{label}</p>

      <div
        className={`mt-2 flex items-center gap-2 text-sm font-medium text-zinc-200 ${extraClass}`}
      >
        {icon}

        <span className="break-all">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#101010] p-4 text-[#F5F1E8] sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7">

        <button
          onClick={() => navigate("/admin/leads")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-[#C5A15A]"
        >
          <ArrowLeft size={18} />
          Back to Leads
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Lead Details
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Manage customer information and follow-ups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* Lead Status Badge */}
            <span
              className={`w-fit rounded-full border px-4 py-2 text-sm font-medium capitalize ${
                statusStyles[lead.status] || ""
              }`}
            >
              {lead.status}
            </span>

            {/* Delete Lead Button */}
            <button
              onClick={handleDeleteLead}
              disabled={deletingLead}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:border-red-500/50 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deletingLead ? (
                <RefreshCw
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <Trash2 size={17} />
              )}

              {deletingLead ? "Deleting..." : "Delete Lead"}
            </button>

          </div>
        </div>
      </div>

      {/* Customer Profile */}
      <div className={`mb-6 ${cardStyle}`}>

        <div className="flex flex-wrap items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C5A15A]/20 bg-[#C5A15A]/10 text-[#C5A15A]">
            <UserRound size={30} />
          </div>

          <div className="min-w-0">

            <h2 className="text-xl font-semibold">
              {lead.customerName}
            </h2>

            <p className="mt-1 break-all text-xs text-zinc-500">
              Lead ID: {lead._id}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Created on {formatDateTime(lead.createdAt)}
            </p>

          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className={`mb-6 ${cardStyle}`}>

        <h2 className="mb-6 text-lg font-semibold">
          Customer Information
        </h2>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {infoItem(
            "Phone Number",
            <Phone size={16} className="shrink-0 text-[#C5A15A]" />,
            lead.customerPhone || "N/A"
          )}

          {infoItem(
            "Email Address",
            <Mail size={16} className="shrink-0 text-[#C5A15A]" />,
            lead.customerEmail || "N/A"
          )}

          {infoItem(
            "Interested Property",
            <Building2 size={16} className="shrink-0 text-[#C5A15A]" />,
            lead.projectInterested?.propertyName || "Not specified"
          )}

          {infoItem(
            "Customer Budget",
            <IndianRupee size={16} className="shrink-0 text-[#C5A15A]" />,
            lead.budget || "Not specified"
          )}

          {infoItem(
            "Lead Source",
            lead.source === "chatbot" ? (
              <MessageCircle size={16} className="shrink-0 text-[#C5A15A]" />
            ) : (
              <Globe size={16} className="shrink-0 text-[#C5A15A]" />
            ),
            lead.source || "Unknown",
            "capitalize"
          )}

          {infoItem(
            "Consent to Contact",
            <CheckCircle2 size={16} className="shrink-0 text-green-500" />,
            lead.consentToContact ? "Yes" : "No"
          )}

          {infoItem(
            "Session ID",
            <Globe size={16} className="shrink-0 text-[#C5A15A]" />,
            lead.sessionId || "No session"
          )}

          {infoItem(
            "Last Updated",
            <Clock size={16} className="shrink-0 text-[#C5A15A]" />,
            formatDateTime(lead.updatedAt)
          )}

        </div>

        {/* Quick Contact */}
        <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">

          {lead.customerPhone && (
            <a
              href={`tel:${lead.customerPhone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#d6b875]"
            >
              <Phone size={17} />
              Call Customer
            </a>
          )}

          {lead.customerEmail && (
            <a
              href={`mailto:${lead.customerEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C5A15A]/25 px-5 py-3 text-sm font-medium text-[#C5A15A] transition hover:bg-[#C5A15A]/10"
            >
              <Mail size={17} />
              Send Email
            </a>
          )}

        </div>
      </div>

      {/* Status Update */}
      <div className={`mb-6 ${cardStyle}`}>

        <h2 className="mb-4 text-lg font-semibold">
          Update Lead Status
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row">

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white outline-none transition focus:border-[#C5A15A] sm:max-w-xs"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="visited">Visited</option>
            <option value="closed">Closed</option>
          </select>

          <button
            onClick={handleStatusUpdate}
            disabled={updatingStatus || status === lead.status}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#d6b875] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save size={17} />

            {updatingStatus ? "Updating..." : "Save Status"}
          </button>

        </div>
      </div>

      {/* Add Call Conversation */}
      <div className={`mb-6 ${cardStyle}`}>

        <h2 className="text-lg font-semibold">
          Add Call Conversation
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Record what happened during your conversation with this customer.
        </p>

        <form onSubmit={handleAddNote} className="mt-5">

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={5}
            maxLength={3000}
            placeholder="Example: Customer is interested in 2BHK. Discussed pricing, payment options and possession date. Customer requested a site visit..."
            className="w-full resize-y rounded-xl border border-white/10 bg-[#202020] p-4 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#C5A15A]"
          />

          <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <p className="text-xs text-zinc-500">
              {note.length}/3000 characters
            </p>

            <button
              type="submit"
              disabled={savingNote || !note.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A15A] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#d6b875] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save size={17} />

              {savingNote ? "Saving..." : "Save Conversation"}
            </button>

          </div>
        </form>
      </div>

      {/* Conversation History */}
      <div className={cardStyle}>

        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl border border-[#C5A15A]/20 bg-[#C5A15A]/10 p-3 text-[#C5A15A]">
            <History size={21} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Conversation History
            </h2>

            <p className="text-sm text-zinc-500">
              {lead.callNotes?.length || 0} conversations recorded
            </p>
          </div>

        </div>

        {lead.callNotes?.length > 0 ? (

          <div className="space-y-5">

            {[...lead.callNotes].reverse().map((item, index) => (
              <div
                key={item._id || index}
                className="relative border-l-2 border-[#C5A15A]/30 pl-5"
              >

                <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-[#101010] bg-[#C5A15A]" />

                <div className="rounded-xl border border-white/5 bg-[#202020] p-4">

                  <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-300">
                    {item.note}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                    <CalendarDays
                      size={14}
                      className="text-[#C5A15A]"
                    />

                    {formatDateTime(item.createdAt)}
                  </p>

                </div>
              </div>
            ))}

          </div>

        ) : (

          <div className="rounded-xl border border-white/5 bg-[#202020] py-10 text-center">

            <History
              size={30}
              className="mx-auto text-zinc-600"
            />

            <p className="mt-3 font-medium text-zinc-300">
              No conversations yet
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Your call notes will appear here.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default LeadDetail;
