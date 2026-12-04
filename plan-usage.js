/*
 * Plan and usage foundation for Red Cat Studio.
 * Replace the sample plan values below with the final product policy before launch.
 * Authentication should hydrate user.id/user.role/user.plan via setSession().
 * A billing adapter should update subscription details and user.plan via setSession().
 * Replace usageStorage with a server/database adapter when accounts are introduced.
 */
(function initializePlanUsage(global) {
  "use strict";

  const DEFAULT_PLAN = "free";

  // All plan limits and feature entitlements live here; consumers select by user.plan.
  const PLAN_CONFIG = Object.freeze({
    free: Object.freeze({
      name: "Free",
      limits: Object.freeze({
        // TEMP: quota limits are disabled while Free-plan state repair is tested.
        dailyExports: null,
        weeklyExports: null,
        maxDurationSeconds: 60,
        maxResolution: "720p",
      }),
      features: Object.freeze({
        captions: true,
        logoOverlay: true,
        watermark: true,
        priorityExport: false,
      }),
    }),
    paid: Object.freeze({
      name: "Paid",
      limits: Object.freeze({
        dailyExports: null,
        weeklyExports: null,
        maxDurationSeconds: 600,
        maxResolution: "4K",
      }),
      features: Object.freeze({
        captions: true,
        logoOverlay: true,
        watermark: true,
        priorityExport: true,
      }),
    }),
  });

  // Auth/billing extension point: real providers can hydrate these fields later.
  const sessionState = {
    user: {
      id: null,
      role: null,
      plan: DEFAULT_PLAN,
    },
    subscription: {
      status: "free",
      provider: null,
      customerId: null,
      subscriptionId: null,
      currentPeriodEndsAt: null,
    },
  };

  const STORAGE_PREFIX = "redcatstudio:usage:v1:";
  const memoryFallback = Object.create(null);

  // Storage is isolated here so localStorage can later be replaced by an API/database.
  const usageStorage = {
    key() {
      const userId = sessionState.user.id;
      const identity = userId == null || userId === "" ? "anonymous" : String(userId);
      return `${STORAGE_PREFIX}${encodeURIComponent(identity)}`;
    },
    read() {
      const key = this.key();
      try {
        const stored = global.localStorage.getItem(key);
        if (stored) {
          const record = JSON.parse(stored);
          if (record && typeof record === "object") return record;
        }
      } catch (_) {
        // Private browsing, blocked storage, or malformed data falls back to memory.
      }
      return memoryFallback[key] || {};
    },
    write(record) {
      const key = this.key();
      memoryFallback[key] = record;
      try {
        global.localStorage.setItem(key, JSON.stringify(record));
      } catch (_) {
        // The in-memory record keeps the UI usable for this page session.
      }
    },
  };

  function getPlanKey() {
    return Object.prototype.hasOwnProperty.call(PLAN_CONFIG, sessionState.user.plan)
      ? sessionState.user.plan
      : DEFAULT_PLAN;
  }

  function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function periodKeys(now = new Date()) {
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysSinceMonday = (weekStart.getDay() + 6) % 7;
    weekStart.setDate(weekStart.getDate() - daysSinceMonday);
    return {
      dayKey: localDateKey(now),
      weekKey: localDateKey(weekStart),
    };
  }

  function safeCount(value) {
    const count = Number(value);
    return Number.isSafeInteger(count) && count > 0 ? count : 0;
  }

  function getUsageRecord(now = new Date()) {
    const keys = periodKeys(now);
    const saved = usageStorage.read();
    const record = {
      dayKey: keys.dayKey,
      weekKey: keys.weekKey,
      dailyCount: saved.dayKey === keys.dayKey ? safeCount(saved.dailyCount) : 0,
      weeklyCount: saved.weekKey === keys.weekKey ? safeCount(saved.weeklyCount) : 0,
      totalCount: safeCount(saved.totalCount),
    };
    usageStorage.write(record);
    return record;
  }

  function getPlan() {
    const key = getPlanKey();
    return { key, ...PLAN_CONFIG[key] };
  }

  function getSession() {
    return {
      user: { ...sessionState.user, plan: getPlanKey() },
      subscription: { ...sessionState.subscription },
    };
  }

  function setSession(nextSession = {}) {
    if (nextSession.user && typeof nextSession.user === "object") {
      Object.assign(sessionState.user, nextSession.user);
    }
    if (nextSession.subscription && typeof nextSession.subscription === "object") {
      Object.assign(sessionState.subscription, nextSession.subscription);
    }
    if (!Object.prototype.hasOwnProperty.call(PLAN_CONFIG, sessionState.user.plan)) {
      sessionState.user.plan = DEFAULT_PLAN;
    }

    const snapshot = getSession();
    global.dispatchEvent(
      new CustomEvent("redcat:session-updated", { detail: snapshot }),
    );
    return snapshot;
  }

  function getUsageSummary() {
    const plan = getPlan();
    return {
      planKey: plan.key,
      plan,
      user: getSession().user,
      usage: getUsageRecord(),
    };
  }

  function canGenerate() {
    const summary = getUsageSummary();
    const limits = summary.plan.limits;
    const usage = summary.usage;
    const dailyAllowed =
      limits.dailyExports == null || usage.dailyCount < limits.dailyExports;
    const weeklyAllowed =
      limits.weeklyExports == null || usage.weeklyCount < limits.weeklyExports;

    return {
      allowed: dailyAllowed && weeklyAllowed,
      planKey: summary.planKey,
      limits: { ...limits },
      usage,
      remaining: {
        daily: limits.dailyExports == null
          ? null
          : Math.max(0, limits.dailyExports - usage.dailyCount),
        weekly: limits.weeklyExports == null
          ? null
          : Math.max(0, limits.weeklyExports - usage.weeklyCount),
      },
      reason: dailyAllowed ? (weeklyAllowed ? null : "weekly-limit") : "daily-limit",
    };
  }

  // Call only after the generation/export service confirms success.
  function recordSuccessfulGeneration() {
    const allowance = canGenerate();
    if (!allowance.allowed) {
      return { success: false, code: "plan-limit-reached", allowance };
    }

    const usage = getUsageRecord();
    usage.dailyCount += 1;
    usage.weeklyCount += 1;
    usage.totalCount += 1;
    usageStorage.write(usage);
    return { success: true, usage };
  }

  // The generator adapter must return { success: true } only after a real successful export.
  async function runIfAllowed(generate) {
    const allowance = canGenerate();
    if (!allowance.allowed) {
      return { success: false, code: "plan-limit-reached", allowance };
    }
    if (typeof generate !== "function") {
      return { success: false, code: "generator-unavailable", allowance };
    }

    try {
      const result = await generate({
        user: getSession().user,
        subscription: { ...sessionState.subscription },
        plan: getPlan(),
      });
      if (!result || result.success !== true) {
        return {
          success: false,
          code: result && result.code ? result.code : "generation-failed",
          result,
          allowance,
        };
      }

      const recorded = recordSuccessfulGeneration();
      if (!recorded.success) return recorded;
      return { success: true, result, usage: getUsageSummary() };
    } catch (error) {
      return { success: false, code: "generation-failed", error, allowance };
    }
  }

  global.RedCatPlanUsage = {
    config: PLAN_CONFIG,
    state: sessionState,
    getPlan,
    getSession,
    setSession,
    getUsageSummary,
    canGenerate,
    recordSuccessfulGeneration,
    runIfAllowed,
  };
})(window);
