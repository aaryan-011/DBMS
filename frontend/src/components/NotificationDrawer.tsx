import React, { useState } from 'react';
import { X, Bell, Check, BellRing, Sparkles, Film, ArrowRight } from 'lucide-react';
import { NotificationItem } from '../types/cinema';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onSelectMovie: (movieId: string) => void;
  onSendTestNotification: () => void;
  pushAllowed: boolean;
  onRequestPushPermission: () => Promise<void>;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onSelectMovie,
  onSendTestNotification,
  pushAllowed,
  onRequestPushPermission,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  if (!isOpen) return null;

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Notifications Drawer">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0D121D] border-l border-white/10 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white font-display">Notifications</h2>
                <p className="text-xs text-slate-400">
                  {unreadCount} unread release alert{unreadCount === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={onMarkAllAsRead}
                  className="text-xs text-slate-400 hover:text-amber-300 transition-colors p-1"
                  title="Mark all as read"
                >
                  Mark read
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close notifications panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Web Push Permission Banner */}
          <div className="p-4 bg-white/[0.02] border-b border-white/5">
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 shrink-0 mt-0.5">
                  <BellRing className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-semibold text-white mb-0.5 font-display">
                    {pushAllowed ? 'Push Notifications Active' : 'Never Miss a Blockbuster Release'}
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed mb-2.5">
                    {pushAllowed
                      ? 'You will receive immediate alerts the second tickets or 70mm pre-sales go live.'
                      : 'Enable browser push notifications to get pinged first when ticket bookings unlock.'}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    {!pushAllowed ? (
                      <button
                        onClick={onRequestPushPermission}
                        className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-black text-xs font-semibold rounded-lg transition-colors shadow-sm"
                      >
                        Enable Push Alerts
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 font-mono">
                        <Check className="w-3.5 h-3.5" /> Web Push Enabled
                      </span>
                    )}

                    <button
                      onClick={onSendTestNotification}
                      className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 text-xs rounded-lg transition-colors border border-white/10 font-mono"
                    >
                      Test Alert
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="px-6 pt-3 flex items-center gap-2 border-b border-white/5">
            <button
              onClick={() => setFilter('all')}
              className={`pb-2.5 text-xs font-medium border-b-2 transition-colors ${
                filter === 'all'
                  ? 'border-amber-400 text-white font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              All Alerts ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`pb-2.5 text-xs font-medium border-b-2 transition-colors ${
                filter === 'unread'
                  ? 'border-amber-400 text-white font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {filtered.length === 0 ? (
              <div className="py-16 text-center text-slate-500">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-30 text-slate-400" />
                <p className="text-xs">No notifications to display</p>
              </div>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    item.read
                      ? 'bg-white/[0.02] border-white/5 text-slate-400'
                      : 'bg-white/[0.05] border-amber-500/20 text-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      {item.category === 'release' && (
                        <Film className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      {item.category === 'perk' && (
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      )}
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <h3 className={`text-xs font-semibold mb-1 ${item.read ? 'text-slate-300' : 'text-white'}`}>
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-3">
                    {item.body}
                  </p>

                  {item.movieId && (
                    <button
                      onClick={() => {
                        onSelectMovie(item.movieId!);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      <span>Book or View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
