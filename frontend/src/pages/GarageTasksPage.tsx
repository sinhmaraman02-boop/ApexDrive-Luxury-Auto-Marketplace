import React, { useCallback, useEffect, useState } from 'react';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import {
  ApiClientError,
  ConciergeTask,
  OrderRecord,
  ordersApi,
  tasksApi,
} from '../services/api';
import { formatINR } from '../utils/formatters';

const STATUS_BADGE: Record<ConciergeTask['status'], string> = {
  pending: 'bg-surface-container-high text-outline',
  in_progress: 'bg-primary-container/20 text-primary',
  completed: 'bg-secondary-container/20 text-secondary',
  cancelled: 'bg-error/15 text-error',
};

const PRIORITY_BADGE: Record<ConciergeTask['priority'], string> = {
  low: 'text-outline',
  medium: 'text-on-surface-variant',
  high: 'text-primary',
  vip: 'text-secondary font-bold',
};

export const GarageTasksPage: React.FC = () => {
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const { showToast } = useStore();

  const [tasks, setTasks] = useState<ConciergeTask[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('');

  // New Task Form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ConciergeTask['category']>('pdi');
  const [priority, setPriority] = useState<ConciergeTask['priority']>('vip');
  const [vehicleRef, setVehicleRef] = useState('2024 Porsche 911 GT3 RS');
  const [dueDate, setDueDate] = useState('');
  const [creating, setCreating] = useState(false);

  // Inline Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const fetchDashboardData = useCallback(async () => {
    if (!isAuthenticated) {
      setTasks([]);
      setOrders([]);
      return;
    }
    setLoading(true);
    try {
      const [tasksRes, ordersRes] = await Promise.all([
        tasksApi.list(statusFilter ? { status: statusFilter } : undefined),
        ordersApi.listMine(),
      ]);
      setTasks(tasksRes.tasks);
      setOrders(ordersRes.orders);
    } catch (err) {
      if (err instanceof ApiClientError) {
        showToast(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, statusFilter, showToast]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      const res = await tasksApi.create({
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        vehicleRef: vehicleRef.trim(),
        dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      });
      setTasks((prev) => [res.task, ...prev]);
      setTitle('');
      setDescription('');
      setDueDate('');
      showToast('Concierge task logged in MongoDB.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to create task.');
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = async (taskId: string, nextStatus: ConciergeTask['status']) => {
    try {
      const res = await tasksApi.update(taskId, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.task : t)));
      showToast(`Task updated to ${nextStatus.replace('_', ' ')}.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update task.');
    }
  };

  const handleSaveTitle = async (taskId: string) => {
    if (!editTitle.trim()) return;
    try {
      const res = await tasksApi.update(taskId, { title: editTitle.trim() });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.task : t)));
      setEditingId(null);
      showToast('Task title saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save task.');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await tasksApi.remove(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      showToast('Task removed from garage log.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete task.');
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-space-md md:px-margin py-space-xl w-full">
      <div className="flex flex-wrap items-end justify-between gap-space-md mb-space-xl">
        <div>
          <span className="font-label-telemetry text-[11px] uppercase tracking-[0.2em] text-secondary">
            Apex Black Enclave • Garage Operations
          </span>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold uppercase tracking-tight mt-1">
            Concierge Tasks &amp; Commissions
          </h1>
          <p className="font-body-md text-body-md text-outline mt-1">
            Manage 120-point PDI inspections, flatbed logistics, and service tasks persisted in MongoDB.
          </p>
        </div>

        {isAuthenticated && user ? (
          <div className="flex items-center gap-space-md bg-surface-container-low px-space-md py-space-sm rounded-xl">
            <div>
              <div className="font-label-telemetry text-[12px] text-on-surface font-bold">
                {user.name}
              </div>
              <div className="font-label-telemetry text-[10px] text-secondary uppercase">
                {user.email} • {user.tier}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                showToast('Signed out of Apex Enclave.');
              }}
              className="px-space-sm py-1.5 rounded-lg bg-surface-container-high hover:bg-error/20 hover:text-error font-label-telemetry text-[11px] uppercase tracking-wider transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={openAuthModal}
            className="px-space-lg py-3 rounded-xl bg-primary-container hover:bg-secondary-container text-on-primary-container hover:text-on-secondary-container font-label-telemetry text-[12px] uppercase tracking-wider font-bold transition-all"
          >
            Sign In / Register to Manage Tasks
          </button>
        )}
      </div>

      {!isAuthenticated ? (
        <div className="bg-surface-container-low rounded-2xl p-space-xl text-center max-w-2xl mx-auto">
          <MaterialIcon name="lock" className="text-[42px] text-secondary mb-space-sm" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase mb-2">
            Authentication Required
          </h2>
          <p className="font-body-md text-body-md text-outline mb-space-lg">
            Sign in or register an Apex Black Enclave account to create, update, and delete concierge
            tasks and view your commission order history.
          </p>
          <button
            type="button"
            onClick={openAuthModal}
            className="px-space-xl py-3 rounded-xl bg-secondary-container text-on-secondary-container font-label-telemetry text-[12px] uppercase tracking-wider font-bold"
          >
            Open Sign In / Register
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Create Task Form */}
          <form
            onSubmit={handleCreateTask}
            className="lg:col-span-4 bg-surface-container-low rounded-xl p-space-lg space-y-space-md shadow-xl"
          >
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
              New Concierge Task
            </h2>

            <div>
              <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                Task Title
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Schedule Akrapovič Dyno Calibration"
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>

            <div>
              <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                Vehicle / Asset Reference
              </label>
              <input
                type="text"
                value={vehicleRef}
                onChange={(e) => setVehicleRef(e.target.value)}
                placeholder="2024 Porsche 911 GT3 RS"
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>

            <div className="grid grid-cols-2 gap-space-sm">
              <div>
                <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ConciergeTask['category'])}
                  className="w-full bg-surface-container rounded-lg px-space-sm py-2.5 font-label-telemetry text-[11px] uppercase text-on-surface focus:outline-none"
                >
                  <option value="pdi">PDI Inspection</option>
                  <option value="acquisition">Acquisition</option>
                  <option value="logistics">Logistics</option>
                  <option value="service">Service / Dyno</option>
                  <option value="financing">Financing</option>
                  <option value="general">General</option>
                </select>
              </div>
              <div>
                <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as ConciergeTask['priority'])}
                  className="w-full bg-surface-container rounded-lg px-space-sm py-2.5 font-label-telemetry text-[11px] uppercase text-on-surface focus:outline-none"
                >
                  <option value="vip">VIP Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                Deadline (Optional)
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>

            <div>
              <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                Notes / Telemetry Instructions
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Specify torque tolerances, delivery bay, or customs docs..."
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full py-3 rounded-xl bg-primary-container hover:bg-secondary-container text-on-primary-container hover:text-on-secondary-container font-label-telemetry text-[12px] uppercase tracking-wider font-bold transition-all disabled:opacity-50"
            >
              {creating ? 'Saving...' : 'Create Task'}
            </button>
          </form>

          {/* Task List & Orders */}
          <div className="lg:col-span-8 space-y-space-xl">
            <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-md">
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
                  Active Tasks ({tasks.length})
                </h2>

                <div className="flex flex-wrap gap-1.5">
                  {['', 'pending', 'in_progress', 'completed'].map((st) => (
                    <button
                      key={st || 'all'}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1 rounded-lg font-label-telemetry text-[10px] uppercase tracking-wider transition-colors ${
                        statusFilter === st
                          ? 'bg-secondary-container text-on-secondary-container font-bold'
                          : 'bg-surface-container text-outline hover:text-on-surface'
                      }`}
                    >
                      {st ? st.replace('_', ' ') : 'All'}
                    </button>
                  ))}
                </div>
              </div>

              {loading ? (
                <p className="font-body-sm text-outline py-space-lg text-center">
                  Loading telemetry tasks...
                </p>
              ) : tasks.length === 0 ? (
                <p className="font-body-sm text-outline py-space-lg text-center">
                  No tasks logged yet. Create a concierge task on the left.
                </p>
              ) : (
                <div className="space-y-space-sm">
                  {tasks.map((task) => (
                    <div
                      key={task._id}
                      className="p-space-md rounded-xl bg-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-space-md"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`px-2 py-0.5 rounded font-label-telemetry text-[10px] uppercase ${STATUS_BADGE[task.status]}`}
                          >
                            {task.status.replace('_', ' ')}
                          </span>
                          <span
                            className={`font-label-telemetry text-[10px] uppercase ${PRIORITY_BADGE[task.priority]}`}
                          >
                            • {task.priority}
                          </span>
                          <span className="font-label-telemetry text-[10px] uppercase text-outline">
                            • {task.category}
                          </span>
                          {task.vehicleRef && (
                            <span className="font-label-telemetry text-[10px] text-secondary">
                              • {task.vehicleRef}
                            </span>
                          )}
                          {task.dueDate && (
                            <span className="font-label-telemetry text-[10px] text-primary">
                              • Due {new Date(task.dueDate).toLocaleDateString('en-IN')}
                            </span>
                          )}
                        </div>

                        {editingId === task._id ? (
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="flex-1 bg-surface-container-high rounded px-2.5 py-1 text-body-sm text-on-surface focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveTitle(task._id)}
                              className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-label-telemetry text-[10px] uppercase font-bold"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="px-2 py-1 rounded bg-surface-container-high text-outline font-label-telemetry text-[10px] uppercase"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <h3 className="font-headline-sm text-[15px] text-on-surface font-semibold">
                            {task.title}
                          </h3>
                        )}

                        {task.description && (
                          <p className="font-body-sm text-[13px] text-outline mt-0.5">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label="Task status"
                          value={task.status}
                          onChange={(e) =>
                            handleStatusChange(task._id, e.target.value as ConciergeTask['status'])
                          }
                          className="bg-surface-container-high rounded-lg px-2.5 py-1.5 font-label-telemetry text-[10px] uppercase text-on-surface focus:outline-none"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <button
                          type="button"
                          aria-label="Edit task title"
                          onClick={() => {
                            setEditingId(task._id);
                            setEditTitle(task.title);
                          }}
                          className="p-1.5 rounded-lg bg-surface-container-high text-outline hover:text-secondary transition-colors"
                        >
                          <MaterialIcon name="edit" className="text-[16px]" />
                        </button>

                        <button
                          type="button"
                          aria-label="Delete task"
                          onClick={() => handleDeleteTask(task._id)}
                          className="p-1.5 rounded-lg bg-surface-container-high text-outline hover:text-error transition-colors"
                        >
                          <MaterialIcon name="delete" className="text-[16px]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order History */}
            <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl">
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase mb-space-md">
                Authorized Commissions ({orders.length})
              </h2>
              {orders.length === 0 ? (
                <p className="font-body-sm text-outline">
                  No commissions authorized under this account yet.
                </p>
              ) : (
                <div className="space-y-space-sm">
                  {orders.map((ord) => (
                    <div
                      key={ord._id}
                      className="p-space-md rounded-xl bg-surface-container flex flex-wrap items-center justify-between gap-space-md"
                    >
                      <div>
                        <div className="font-label-telemetry text-[12px] text-secondary font-bold">
                          #{ord.orderNumber}
                        </div>
                        <div className="font-body-sm text-outline">
                          {ord.items.length} item(s) • Status: {ord.status.toUpperCase()}
                        </div>
                      </div>
                      <div className="font-currency-display-mobile text-[16px] text-on-surface font-bold">
                        {formatINR(ord.pricing.netTotalDue)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
