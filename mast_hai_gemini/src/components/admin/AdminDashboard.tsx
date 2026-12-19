import React, { useState } from 'react';
import {
  Users,
  Mail,
  MessageSquare,
  Sparkles,
  Send,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
  Trash2,
  Edit2,
  Calendar,
  DollarSign,
  TrendingUp,
  Settings,
  Music,
  Utensils,
  Share2,
  Check,
  X,
  Phone,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  WeddingGuest,
  CampaignMessage,
  WeddingSettings,
  WeddingEvent,
} from '../../types';

interface AdminDashboardProps {
  guests: WeddingGuest[];
  setGuests: React.Dispatch<React.SetStateAction<WeddingGuest[]>>;
  campaigns: CampaignMessage[];
  setCampaigns: React.Dispatch<React.SetStateAction<CampaignMessage[]>>;
  settings: WeddingSettings;
  setSettings: React.Dispatch<React.SetStateAction<WeddingSettings>>;
  events: WeddingEvent[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  guests,
  setGuests,
  campaigns,
  setCampaigns,
  settings,
  setSettings,
  events,
}) => {
  const [activeTab, setActiveTab] = useState<'guests' | 'campaigns' | 'settings'>('guests');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterGroup, setFilterGroup] = useState<string>('all');

  // Add Guest Modal
  const [showAddGuestModal, setShowAddGuestModal] = useState(false);
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestEmail, setNewGuestEmail] = useState('');
  const [newGuestPhone, setNewGuestPhone] = useState('');
  const [newGuestGroup, setNewGuestGroup] = useState<WeddingGuest['group']>('Close Friends');
  const [newGuestPlusOne, setNewGuestPlusOne] = useState(true);

  // AI Campaign Creator Modal
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [campaignTitle, setCampaignTitle] = useState('');
  const [campaignChannel, setCampaignChannel] = useState<'Email' | 'SMS' | 'Both'>('SMS');
  const [campaignAudience, setCampaignAudience] = useState<CampaignMessage['targetAudience']>('Pending RSVPs');
  const [campaignTone, setCampaignTone] = useState('Warm and heartfelt');
  const [campaignType, setCampaignType] = useState('RSVP Reminder');
  const [campaignSubject, setCampaignSubject] = useState('');
  const [campaignContent, setCampaignContent] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // KPIs
  const totalInvited = guests.length;
  const attendingCount = guests.filter((g) => g.status === 'Attending').length;
  const pendingCount = guests.filter((g) => g.status === 'Pending').length;
  const declinedCount = guests.filter((g) => g.status === 'Declined').length;
  const totalPlusOnes = guests.filter((g) => g.status === 'Attending' && g.plusOneAttending).length;
  const totalHeads = attendingCount + totalPlusOnes;

  // Filtered Guests
  const filteredGuests = guests.filter((g) => {
    const matchSearch =
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.phone.includes(searchQuery);
    const matchStatus = filterStatus === 'all' || g.status === filterStatus;
    const matchGroup = filterGroup === 'all' || g.group === filterGroup;
    return matchSearch && matchStatus && matchGroup;
  });

  // Handle Add Guest
  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;

    const guest: WeddingGuest = {
      id: `g-${Date.now()}`,
      name: newGuestName,
      email: newGuestEmail,
      phone: newGuestPhone,
      group: newGuestGroup,
      status: 'Pending',
      plusOneAllowed: newGuestPlusOne,
      dietaryPreferences: 'Standard',
      allergies: 'None',
      tableAssignment: 'Unassigned',
    };

    try {
      await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guest),
      });
      setGuests([guest, ...guests]);
      setShowAddGuestModal(false);
      setNewGuestName('');
      setNewGuestEmail('');
      setNewGuestPhone('');
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Guest
  const handleDeleteGuest = async (id: string) => {
    if (!confirm('Are you sure you want to remove this guest?')) return;
    try {
      await fetch(`/api/guests/${id}`, { method: 'DELETE' });
      setGuests((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // AI Campaign Draft Generator
  const handleGenerateCampaignWithAi = async () => {
    setIsAiGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignType,
          channel: campaignChannel,
          audience: campaignAudience,
          coupleNames: settings.coupleNames,
          tone: campaignTone,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setCampaignSubject(data.subject || '');
        setCampaignContent(data.content || '');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Send Broadcast Campaign
  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignContent.trim()) return;

    const targetAudienceCount =
      campaignAudience === 'Pending RSVPs'
        ? pendingCount
        : campaignAudience === 'Attending Guests'
        ? attendingCount
        : guests.length;

    const newCampaign: CampaignMessage = {
      id: `camp-${Date.now()}`,
      title: campaignTitle || `${campaignType} (${campaignChannel})`,
      channel: campaignChannel,
      targetAudience: campaignAudience,
      subject: campaignSubject,
      content: campaignContent,
      status: 'Sent',
      sentAt: new Date().toISOString(),
      sentCount: targetAudienceCount,
      openRate: campaignChannel === 'SMS' ? 98 : 84,
      clickRate: campaignChannel === 'SMS' ? 79 : 62,
    };

    setCampaigns([newCampaign, ...campaigns]);
    setShowCampaignModal(false);
    setCampaignTitle('');
    setCampaignSubject('');
    setCampaignContent('');

    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#8b5cf6', '#a855f7'],
    });
  };

  // Export CSV
  const exportGuestsCsv = () => {
    const headers = ['Name', 'Email', 'Phone', 'Group', 'Status', 'PlusOne', 'Dietary', 'Table'];
    const rows = guests.map((g) => [
      `"${g.name}"`,
      `"${g.email}"`,
      `"${g.phone}"`,
      `"${g.group}"`,
      `"${g.status}"`,
      g.plusOneAttending ? `"Yes (${g.plusOneName || 'Guest'})"` : '"No"',
      `"${g.dietaryPreferences}"`,
      `"${g.tableAssignment}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wedding_guests_${settings.coupleNames.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full min-h-screen bg-neutral-100/70 text-neutral-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-300/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Wedding Operations & Campaign Suite</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-luxury font-light text-neutral-900">
              Admin & Communications Dashboard
            </h1>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1">
              Manage RSVP confirmations, dietary allergies, table assignments, and broadcast multi-channel SMS & Email campaigns.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCampaignModal(true)}
              className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition shadow-sm flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>New AI Campaign Blast</span>
            </button>

            <button
              onClick={() => setShowAddGuestModal(true)}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 font-semibold text-xs transition shadow-xs flex items-center gap-2"
            >
              <Plus className="w-3.5 h-3.5 text-neutral-600" />
              <span>Add Guest</span>
            </button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Attending Headcount</div>
            <div className="text-3xl font-serif-luxury font-medium text-emerald-700 mt-2">
              {totalHeads}{' '}
              <span className="text-xs font-normal text-neutral-500">
                ({attendingCount} + {totalPlusOnes} plus-ones)
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 mt-1">Out of {totalInvited} invited parties</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Pending RSVPs</div>
            <div className="text-3xl font-serif-luxury font-medium text-amber-600 mt-2">{pendingCount}</div>
            <div className="text-[11px] text-amber-700 mt-1">Due by {settings.rsvpDeadline}</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Declined Guests</div>
            <div className="text-3xl font-serif-luxury font-medium text-neutral-600 mt-2">{declinedCount}</div>
            <div className="text-[11px] text-neutral-400 mt-1">Blessings recorded</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Campaign Outreach</div>
            <div className="text-3xl font-serif-luxury font-medium text-indigo-700 mt-2">{campaigns.length} Blasts</div>
            <div className="text-[11px] text-emerald-600 mt-1">Average 92% Delivery Open Rate</div>
          </div>
        </div>

        {/* Tabs Bar: Guest Directory vs Campaign Manager vs Event Settings */}
        <div className="flex items-center gap-2 border-b border-neutral-200 pb-2">
          <button
            onClick={() => setActiveTab('guests')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'guests'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Guest Directory ({guests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('campaigns')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'campaigns'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
            <span>Multi-Channel Campaigns ({campaigns.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Settings className="w-3.5 h-3.5 text-neutral-400" />
            <span>Wedding Website Settings</span>
          </button>
        </div>

        {/* ================= TAB 1: GUEST DIRECTORY ================= */}
        {activeTab === 'guests' && (
          <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guest by name, email, or phone..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-neutral-300 text-xs text-neutral-700 bg-white"
                >
                  <option value="all">All RSVP Statuses</option>
                  <option value="Attending">Attending</option>
                  <option value="Pending">Pending</option>
                  <option value="Declined">Declined</option>
                </select>

                <select
                  value={filterGroup}
                  onChange={(e) => setFilterGroup(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-neutral-300 text-xs text-neutral-700 bg-white"
                >
                  <option value="all">All Guest Groups</option>
                  <option value="Bridal Party">Bridal Party</option>
                  <option value="Bride Family">Bride Family</option>
                  <option value="Groom Family">Groom Family</option>
                  <option value="Close Friends">Close Friends</option>
                  <option value="VIP">VIP</option>
                </select>

                <button
                  onClick={exportGuestsCsv}
                  className="px-3.5 py-2 rounded-xl border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Guests Table */}
            <div className="overflow-x-auto rounded-2xl border border-neutral-200">
              <table className="w-full text-left text-xs text-neutral-700">
                <thead className="bg-neutral-50 text-neutral-500 uppercase tracking-wider font-semibold border-b border-neutral-200">
                  <tr>
                    <th className="py-3 px-4">Guest & Contact</th>
                    <th className="py-3 px-4">Group</th>
                    <th className="py-3 px-4">RSVP Status</th>
                    <th className="py-3 px-4">Plus-One</th>
                    <th className="py-3 px-4">Dietary & Allergies</th>
                    <th className="py-3 px-4">Table / Seating</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/70">
                  {filteredGuests.map((guest) => (
                    <tr key={guest.id} className="hover:bg-neutral-50/70 transition">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-neutral-900">{guest.name}</div>
                        <div className="text-[11px] text-neutral-500">{guest.email || guest.phone}</div>
                        {guest.songRequest && (
                          <div className="text-[10px] text-indigo-600 flex items-center gap-1 mt-0.5">
                            <Music className="w-2.5 h-2.5" />
                            <span>{guest.songRequest}</span>
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] font-medium text-neutral-700">
                          {guest.group}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            guest.status === 'Attending'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : guest.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-neutral-100 text-neutral-500 border border-neutral-200'
                          }`}
                        >
                          {guest.status === 'Attending' && <CheckCircle2 className="w-3 h-3" />}
                          {guest.status === 'Pending' && <Clock className="w-3 h-3" />}
                          {guest.status === 'Declined' && <XCircle className="w-3 h-3" />}
                          <span>{guest.status}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        {guest.plusOneAttending ? (
                          <span className="text-emerald-700 font-medium">
                            Yes (+1: {guest.plusOneName || 'Partner'})
                          </span>
                        ) : guest.plusOneAllowed ? (
                          <span className="text-neutral-400">Allowed (None)</span>
                        ) : (
                          <span className="text-neutral-300">Single invite</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-neutral-800 font-medium">{guest.dietaryPreferences}</div>
                        {guest.allergies && guest.allergies !== 'None' && (
                          <div className="text-[10px] text-rose-600 font-medium">
                            Allergies: {guest.allergies}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <input
                          type="text"
                          value={guest.tableAssignment}
                          onChange={(e) => {
                            const val = e.target.value;
                            setGuests((prev) =>
                              prev.map((g) => (g.id === guest.id ? { ...g, tableAssignment: val } : g))
                            );
                          }}
                          className="px-2 py-1 rounded-md border border-neutral-200 text-xs w-36 focus:ring-1 focus:ring-indigo-500"
                        />
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleDeleteGuest(guest.id)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-600 transition"
                          title="Remove Guest"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 2: CAMPAIGN MANAGER ================= */}
        {activeTab === 'campaigns' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-serif-luxury font-medium text-neutral-900">
                  Multi-Channel Outreach (Email + SMS)
                </h2>
                <p className="text-xs text-neutral-600">
                  Deliver automated RSVPs, shuttle updates, and day-of welcome notifications.
                </p>
              </div>

              <button
                onClick={() => setShowCampaignModal(true)}
                className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Create AI Campaign</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold border border-indigo-200">
                        {camp.channel === 'SMS' ? <Phone className="w-3 h-3" /> : <Mail className="w-3 h-3" />}
                        {camp.channel} Channel
                      </span>

                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          camp.status === 'Sent'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {camp.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif-luxury font-medium text-neutral-900 mb-1">{camp.title}</h3>
                    <div className="text-[11px] text-neutral-500 mb-3">Audience: {camp.targetAudience}</div>

                    {camp.subject && (
                      <div className="text-xs font-semibold text-neutral-800 mb-2">Subject: {camp.subject}</div>
                    )}

                    <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 leading-relaxed font-mono line-clamp-4 whitespace-pre-wrap">
                      {camp.content}
                    </div>
                  </div>

                  {camp.status === 'Sent' && (
                    <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                      <div>Sent to: {camp.sentCount} recipients</div>
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-700 font-semibold">{camp.openRate}% Open</span>
                        <span className="text-indigo-700 font-semibold">{camp.clickRate}% Click</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: SETTINGS EDITOR ================= */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-xs max-w-3xl space-y-6">
            <h2 className="text-2xl font-serif-luxury font-medium text-neutral-900">
              Wedding Website Configuration
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                  Couple Display Names
                </label>
                <input
                  type="text"
                  value={settings.coupleNames}
                  onChange={(e) => setSettings({ ...settings, coupleNames: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                  Wedding Event Date
                </label>
                <input
                  type="date"
                  value={settings.eventDate}
                  onChange={(e) => setSettings({ ...settings, eventDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                  Location City / Region
                </label>
                <input
                  type="text"
                  value={settings.locationCity}
                  onChange={(e) => setSettings({ ...settings, locationCity: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                  RSVP Deadline
                </label>
                <input
                  type="date"
                  value={settings.rsvpDeadline}
                  onChange={(e) => setSettings({ ...settings, rsvpDeadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                Full Venue Name & Address
              </label>
              <input
                type="text"
                value={settings.venueFull}
                onChange={(e) => setSettings({ ...settings, venueFull: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase mb-1">
                Our Story Narrative
              </label>
              <textarea
                rows={4}
                value={settings.storyDescription}
                onChange={(e) => setSettings({ ...settings, storyDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* ================= MODAL: ADD GUEST ================= */}
        {showAddGuestModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-neutral-200 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
                <h3 className="text-xl font-serif-luxury font-medium text-neutral-900">Add Wedding Guest</h3>
                <button
                  onClick={() => setShowAddGuestModal(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddGuest} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="e.g. Eleanor Rigby"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newGuestEmail}
                    onChange={(e) => setNewGuestEmail(e.target.value)}
                    placeholder="eleanor@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={newGuestPhone}
                    onChange={(e) => setNewGuestPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Guest Group</label>
                    <select
                      value={newGuestGroup}
                      onChange={(e) => setNewGuestGroup(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                    >
                      <option value="Bridal Party">Bridal Party</option>
                      <option value="Bride Family">Bride Family</option>
                      <option value="Groom Family">Groom Family</option>
                      <option value="Close Friends">Close Friends</option>
                      <option value="Colleagues">Colleagues</option>
                      <option value="VIP">VIP</option>
                    </select>
                  </div>

                  <div className="flex flex-col justify-end pb-1">
                    <label className="flex items-center gap-2 text-xs text-neutral-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newGuestPlusOne}
                        onChange={(e) => setNewGuestPlusOne(e.target.checked)}
                        className="rounded text-indigo-600"
                      />
                      <span>Allow Plus-One</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => setShowAddGuestModal(false)}
                    className="flex-1 py-2.5 rounded-xl border border-neutral-300 text-xs text-neutral-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-md"
                  >
                    Add Guest
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================= MODAL: AI CAMPAIGN CREATOR ================= */}
        {showCampaignModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-neutral-200 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-xl font-serif-luxury font-medium text-neutral-900">
                    AI Campaign Composer (Email & SMS)
                  </h3>
                </div>
                <button
                  onClick={() => setShowCampaignModal(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Generator Options */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">Channel</label>
                    <select
                      value={campaignChannel}
                      onChange={(e) => setCampaignChannel(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                    >
                      <option value="SMS">SMS Text Blast</option>
                      <option value="Email">Email Announcement</option>
                      <option value="Both">Multi-Channel (Both)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">Audience</label>
                    <select
                      value={campaignAudience}
                      onChange={(e) => setCampaignAudience(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                    >
                      <option value="Pending RSVPs">Pending RSVPs Only ({pendingCount})</option>
                      <option value="Attending Guests">Attending Guests Only ({attendingCount})</option>
                      <option value="All Guests">All Guests ({guests.length})</option>
                      <option value="Bridal Party">Bridal Party Only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">
                      Campaign Purpose
                    </label>
                    <select
                      value={campaignType}
                      onChange={(e) => setCampaignType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                    >
                      <option value="RSVP Reminder">Friendly RSVP Reminder</option>
                      <option value="Save the Date">Save the Date Announcement</option>
                      <option value="Airport Shuttle">Airport Shuttle & Logistics</option>
                      <option value="Day-of Welcome">Day-of Welcome & Weather</option>
                      <option value="Photo Gallery Ready">Post-Wedding Photo Gallery Ready</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-neutral-500">
                    Tone: <strong>{campaignTone}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerateCampaignWithAi}
                    disabled={isAiGenerating}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-neutral-950 font-semibold text-xs flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${isAiGenerating ? 'animate-spin' : ''}`} />
                    <span>{isAiGenerating ? 'Gemini is Composing...' : 'Draft with Gemini AI'}</span>
                  </button>
                </div>
              </div>

              {/* Compose/Preview Form */}
              <form onSubmit={handleSendBroadcast} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Campaign Internal Title</label>
                  <input
                    type="text"
                    required
                    value={campaignTitle}
                    onChange={(e) => setCampaignTitle(e.target.value)}
                    placeholder="e.g. 1-Week RSVP Deadline Reminder SMS"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs"
                  />
                </div>

                {campaignChannel !== 'SMS' && (
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Subject Line</label>
                    <input
                      type="text"
                      value={campaignSubject}
                      onChange={(e) => setCampaignSubject(e.target.value)}
                      placeholder="e.g. Important Wedding Update from Elena & Julian"
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs font-medium"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Message Body ({campaignChannel === 'SMS' ? 'SMS Preview' : 'Email Content'})
                  </label>
                  <textarea
                    rows={campaignChannel === 'SMS' ? 3 : 6}
                    required
                    value={campaignContent}
                    onChange={(e) => setCampaignContent(e.target.value)}
                    placeholder="Draft message content with {GuestName} variable..."
                    className="w-full p-3 rounded-xl border border-neutral-300 text-xs font-mono leading-relaxed"
                  />
                </div>

                {/* SMS Phone Bubble Mockup if SMS */}
                {campaignChannel === 'SMS' && campaignContent && (
                  <div className="p-3.5 bg-neutral-100 rounded-2xl border border-neutral-200">
                    <div className="text-[10px] text-neutral-500 font-semibold uppercase mb-1.5">
                      Guest Mobile SMS Preview:
                    </div>
                    <div className="max-w-xs bg-emerald-600 text-white text-xs p-3 rounded-2xl rounded-bl-xs shadow-xs">
                      {campaignContent.replace('{GuestName}', 'Sofia')}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => setShowCampaignModal(false)}
                    className="flex-1 py-3 rounded-xl border border-neutral-300 text-xs font-medium text-neutral-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Broadcast Campaign Now</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
