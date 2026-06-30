'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Lock, 
  Mail, 
  Trash2, 
  CheckCircle, 
  Inbox, 
  RefreshCw, 
  ShieldAlert,
  Loader2,
  Calendar,
  MessageSquare
} from 'lucide-react';

interface MessageData {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  readStatus: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch messages from database
  const fetchMessages = useCallback(async (pwd: string) => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/messages', {
        headers: {
          'x-admin-password': pwd,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch messages');
      }

      setMessages(data.messages || []);
      setIsAuthorized(true);
      // Cache password in sessionStorage on success
      sessionStorage.setItem('admin_pwd', pwd);
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      setIsAuthorized(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Check cached credentials on mount
  useEffect(() => {
    const cachedPwd = sessionStorage.getItem('admin_pwd');
    if (cachedPwd) {
      setPassword(cachedPwd);
      fetchMessages(cachedPwd);
    }
  }, [fetchMessages]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    fetchMessages(password);
  };

  const handleToggleRead = async (id: string, currentStatus: boolean) => {
    try {
      const cachedPwd = sessionStorage.getItem('admin_pwd') || password;
      const response = await fetch('/api/admin/messages', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': cachedPwd,
        },
        body: JSON.stringify({ id, readStatus: !currentStatus }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update status');
      }

      // Update state locally
      setMessages((prev) =>
        prev.map((msg) => (msg._id === id ? { ...msg, readStatus: !currentStatus } : msg))
      );
      setSuccessMsg('Message status updated!');
      setTimeout(() => setSuccessMsg(''), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to update message');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;

    try {
      const cachedPwd = sessionStorage.getItem('admin_pwd') || password;
      const response = await fetch(`/api/admin/messages?id=${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-password': cachedPwd,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete message');
      }

      // Update state locally
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
      setSuccessMsg('Message deleted!');
      setTimeout(() => setSuccessMsg(''), 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to delete message');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_pwd');
    setPassword('');
    setIsAuthorized(false);
    setMessages([]);
    setError('');
  };

  // Stats calculation
  const totalCount = messages.length;
  const unreadCount = messages.filter((m) => !m.readStatus).length;
  const readCount = totalCount - unreadCount;

  // Render Login Panel
  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-300 p-4">
        <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-content/10">
          <div className="card-body p-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-primary/10 text-primary">
                <Lock className="h-10 w-10" />
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold font-display text-base-content">Admin Dashboard</h2>
              <p className="text-sm text-base-content/60 mt-2">
                Enter your admin password to view received messages
              </p>
            </div>

            {error && (
              <div className="alert alert-error text-sm py-2 px-3 justify-center">
                <ShieldAlert className="h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div className="form-control">
                <label className="label" htmlFor="admin-pass">
                  <span className="label-text font-semibold">Password</span>
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input input-bordered w-full focus:input-primary"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-full gap-2 mt-4"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Access Dashboard'}
              </button>
            </form>

            <div className="border-t border-base-content/10 pt-4">
              <Link href="/" className="btn btn-ghost btn-sm gap-2">
                <ArrowLeft className="h-4 w-4" />
                Return to Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Admin Dashboard Content
  return (
    <div className="min-h-screen bg-base-300 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-base-content/10 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold font-display text-base-content flex items-center gap-2">
              <Inbox className="h-8 w-8 text-primary" />
              Inbound Messages
            </h1>
            <p className="text-sm text-base-content/60 mt-1">
              Review and manage received contact form submissions.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => fetchMessages(password)}
              disabled={isLoading}
              className="btn btn-outline btn-sm gap-2 shrink-0"
              title="Refresh messages"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button onClick={handleLogout} className="btn btn-error btn-sm shrink-0">
              Logout
            </button>
            <Link href="/" className="btn btn-ghost btn-sm gap-1 ml-auto sm:ml-0">
              <ArrowLeft className="h-4 w-4" />
              Portfolio
            </Link>
          </div>
        </div>

        {/* Action feedback */}
        {successMsg && (
          <div className="alert alert-success py-2 px-4 shadow-md text-sm fixed bottom-4 right-4 z-50 w-auto">
            <span>{successMsg}</span>
          </div>
        )}

        {/* Statistics Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="card bg-base-100 border border-base-content/5 p-4 shadow-sm text-center">
            <div className="text-xs font-semibold text-base-content/50 uppercase">Total</div>
            <div className="text-2xl sm:text-3xl font-bold mt-1 text-base-content">{totalCount}</div>
          </div>
          <div className="card bg-base-100 border border-base-content/5 p-4 shadow-sm text-center">
            <div className="text-xs font-semibold text-warning uppercase">Unread</div>
            <div className="text-2xl sm:text-3xl font-bold mt-1 text-warning">{unreadCount}</div>
          </div>
          <div className="card bg-base-100 border border-base-content/5 p-4 shadow-sm text-center">
            <div className="text-xs font-semibold text-success uppercase">Read</div>
            <div className="text-2xl sm:text-3xl font-bold mt-1 text-success">{readCount}</div>
          </div>
        </div>

        {/* Message Content */}
        {isLoading && messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
            <p className="text-base-content/60">Loading submissions...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="card bg-base-100 border border-base-content/10 shadow-md p-12 text-center flex flex-col items-center justify-center space-y-4">
            <MessageSquare className="h-16 w-16 text-base-content/20" />
            <h3 className="text-xl font-bold">No Messages Found</h3>
            <p className="text-base-content/60 max-w-sm text-sm">
              When someone fills out the contact form on your portfolio website, it will show up here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {messages.map((msg) => (
              <div 
                key={msg._id} 
                className={`card bg-base-100 border transition-all shadow-md ${
                  msg.readStatus 
                    ? 'border-base-content/10 opacity-75' 
                    : 'border-primary/30 ring-1 ring-primary/10 shadow-primary/5'
                }`}
              >
                <div className="card-body p-6 space-y-4">
                  {/* Sender & Date Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-base-content/5 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg text-base-content">{msg.name}</h3>
                        {!msg.readStatus && (
                          <span className="badge badge-sm badge-warning font-semibold">New</span>
                        )}
                      </div>
                      <a 
                        href={`mailto:${msg.email}`} 
                        className="text-xs text-primary hover:underline flex items-center gap-1 mt-1"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {msg.email}
                      </a>
                    </div>

                    <div className="text-xs text-base-content/50 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(msg.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </div>
                  </div>

                  {/* Subject and Message */}
                  <div>
                    <h4 className="font-semibold text-base text-base-content">
                      <span className="text-base-content/50 font-medium">Subject:</span> {msg.subject}
                    </h4>
                    <p className="text-sm text-base-content/85 mt-2 bg-base-200 p-4 rounded-xl whitespace-pre-wrap leading-relaxed">
                      {msg.message}
                    </p>
                  </div>

                  {/* Actions footer */}
                  <div className="flex justify-end gap-2 pt-2 border-t border-base-content/5">
                    <button
                      onClick={() => handleToggleRead(msg._id, msg.readStatus)}
                      className={`btn btn-sm gap-1.5 ${
                        msg.readStatus 
                          ? 'btn-outline btn-ghost' 
                          : 'btn-outline btn-success'
                      }`}
                    >
                      <CheckCircle className="h-4 w-4" />
                      {msg.readStatus ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="btn btn-sm btn-error btn-outline gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
