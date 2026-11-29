
import { addNotification } from "@/utils/notifications";
import { addUserNotification } from "@/utils/userNotifications";

const INVESTMENTS_KEY = "wealthpoint_investments";

// Get all investments
export function getAllInvestments() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return JSON.parse(
      localStorage.getItem(INVESTMENTS_KEY) || "[]"
    );
  } catch (error) {
    console.error("Error loading investments:", error);
    return [];
  }
}

// Get investments belonging to one user
export function getUserInvestments(userId) {
  if (!userId) return [];

  return getAllInvestments().filter(
    (investment) => investment.userId === userId
  );
}

// Create a new investment
export function createInvestment(user, plan, amount) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Investment storage is unavailable.",
    };
  }

  if (!user || !user.id || user.role !== "user") {
    return {
      success: false,
      message: "Please log in with a valid user account.",
    };
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return {
      success: false,
      message: "Enter a valid investment amount.",
    };
  }

  if (!plan || numericAmount < plan.minimum) {
    return {
      success: false,
      message: "Your amount is below this plan's minimum investment.",
    };
  }

  const investment = {
    id: crypto.randomUUID(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    planId: plan.id,
    planName: plan.name,
    amount: numericAmount,
    duration: plan.duration,
    returnRate: plan.returnRate,
    expectedReturn: numericAmount * (plan.returnRate / 100),
    status: "Active",
    startDate: new Date().toISOString(),
    endDate: new Date(
      Date.now() + plan.duration * 24 * 60 * 60 * 1000
    ).toISOString(),
  };

  const investments = getAllInvestments();

  investments.unshift(investment);

  localStorage.setItem(
    INVESTMENTS_KEY,
    JSON.stringify(investments)
  );

  // Notify administrator about the new investment
  addNotification({
    type: "investment",
    title: "New Investment Created",
    message: `${user.name} created a ${plan.name} investment worth ₦${numericAmount.toLocaleString("en-NG")}.`,
    userId: user.id,
    userName: user.name,
    amount: numericAmount,
  });

  // Notify user about their new investment
  addUserNotification(user.id, {
    type: "investment",
    title: "Investment Created Successfully",
    message: `Your ${plan.name} investment of ₦${numericAmount.toLocaleString("en-NG")} has been created successfully.`,
    amount: numericAmount,
  });

  return {
    success: true,
    message: "Demo investment created successfully.",
    investment,
  };
}

// Update an investment's status
export function updateInvestmentStatus(investmentId, newStatus) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Investment storage is unavailable.",
    };
  }

  const allowedStatuses = ["Active", "Completed", "Cancelled"];

  if (!allowedStatuses.includes(newStatus)) {
    return {
      success: false,
      message: "Invalid investment status.",
    };
  }

  const investments = getAllInvestments();

  const investmentIndex = investments.findIndex(
    (investment) => investment.id === investmentId
  );

  if (investmentIndex === -1) {
    return {
      success: false,
      message: "Investment not found.",
    };
  }

  const previousStatus = investments[investmentIndex].status;

  investments[investmentIndex] = {
    ...investments[investmentIndex],
    status: newStatus,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    INVESTMENTS_KEY,
    JSON.stringify(investments)
  );

  const investment = investments[investmentIndex];

  // Notify when an investment is completed
  if (newStatus === "Completed" && previousStatus !== "Completed") {
    // Notify administrator
    addNotification({
      type: "investment_completed",
      title: "Investment Completed",
      message: `${investment.userName} has an investment in ${investment.planName} worth ₦${investment.amount.toLocaleString("en-NG")} marked as completed.`,
      userId: investment.userId,
      userName: investment.userName,
      amount: investment.amount,
    });

    // Notify the investment owner
    addUserNotification(investment.userId, {
      type: "investment_completed",
      title: "Investment Completed",
      message: `Your ${investment.planName} investment worth ₦${investment.amount.toLocaleString("en-NG")} has been marked as completed.`,
      amount: investment.amount,
    });
  }

  return {
    success: true,
    message: "Investment status updated successfully.",
  };
}
