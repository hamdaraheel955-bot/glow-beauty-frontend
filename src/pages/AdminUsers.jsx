
import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import "./AdminUsers.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  // Discount modal
  const [discountUser, setDiscountUser] = useState(null);
  const [discount, setDiscount] = useState("");
  const [discountMessage, setDiscountMessage] = useState("");
  const [discountError, setDiscountError] = useState("");

  // =====================================================
  // FETCH USERS
  // =====================================================

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/api/admin/users");

      console.log("ADMIN USERS RESPONSE:", response.data);

      const data = response.data;

      let loadedUsers = [];

      if (Array.isArray(data)) {
        loadedUsers = data;
      } else if (Array.isArray(data?.users)) {
        loadedUsers = data.users;
      } else if (Array.isArray(data?.data)) {
        loadedUsers = data.data;
      } else if (Array.isArray(data?.data?.users)) {
        loadedUsers = data.data.users;
      } else if (Array.isArray(data?.result)) {
        loadedUsers = data.result;
      }

      setUsers(loadedUsers);
    } catch (err) {
      console.error("Fetch Users Error:", err);

      setUsers([]);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // HELPERS
  // =====================================================

  const getUserName = (user) => {
    return (
      user.full_name ||
      user.name ||
      user.username ||
      user.fullName ||
      "Unknown User"
    );
  };

  const getInitial = (user) => {
    return getUserName(user).charAt(0).toUpperCase();
  };

  const getUserId = (user) => {
    return user.id || user.user_id || user.userId;
  };

  const getRole = (user) => {
    return String(user.role || "user").toLowerCase();
  };

  const getStatus = (user) => {
    if (user.status !== undefined && user.status !== null) {
      const status = String(user.status).toLowerCase();

      if (
        status === "1" ||
        status === "true" ||
        status === "active"
      ) {
        return "active";
      }

      if (
        status === "0" ||
        status === "false" ||
        status === "inactive" ||
        status === "blocked"
      ) {
        return "blocked";
      }
    }

    if (
      user.is_active !== undefined &&
      user.is_active !== null
    ) {
      return Number(user.is_active) === 1 ||
        user.is_active === true
        ? "active"
        : "blocked";
    }

    if (user.blocked !== undefined) {
      return user.blocked ? "blocked" : "active";
    }

    if (user.is_blocked !== undefined) {
      return user.is_blocked ? "blocked" : "active";
    }

    return "active";
  };

  const isConfirmed = (user) => {
    if (user.is_confirmed !== undefined) {
      return (
        user.is_confirmed === true ||
        Number(user.is_confirmed) === 1
      );
    }

    if (user.confirmed !== undefined) {
      return (
        user.confirmed === true ||
        Number(user.confirmed) === 1
      );
    }

    if (user.email_verified !== undefined) {
      return (
        user.email_verified === true ||
        Number(user.email_verified) === 1
      );
    }

    if (user.is_verified !== undefined) {
      return (
        user.is_verified === true ||
        Number(user.is_verified) === 1
      );
    }

    return true;
  };

  // =====================================================
  // SEARCH
  // NAME + EMAIL + PHONE
  // =====================================================

  const filteredUsers = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      return users;
    }

    return users.filter((user) => {
      const name = String(getUserName(user)).toLowerCase();

      const email = String(user.email || "").toLowerCase();

      const phone = String(
        user.phone ||
          user.phone_number ||
          user.mobile ||
          ""
      ).toLowerCase();

      return (
        name.includes(value) ||
        email.includes(value) ||
        phone.includes(value)
      );
    });
  }, [users, search]);

  // =====================================================
  // DELETE USER
  // =====================================================

  const deleteUser = async (user) => {
    const userId = getUserId(user);
    const role = getRole(user);

    if (!userId) {
      alert("User ID not found.");
      return;
    }

    if (role === "admin") {
      alert("Admin user cannot be deleted.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${getUserName(
        user
      )}"?\n\nThis will permanently remove the user's account.`
    );

    if (!confirmed) return;

    try {
      setActionLoading(`delete-${userId}`);

      await API.delete(`/api/admin/users/${userId}`);

      setUsers((previousUsers) =>
        previousUsers.filter(
          (item) => getUserId(item) !== userId
        )
      );

      alert("User deleted successfully.");
    } catch (err) {
      console.error("Delete User Error:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to delete user."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =====================================================
  // BLOCK / UNBLOCK
  // =====================================================

  const toggleBlockUser = async (user) => {
    const userId = getUserId(user);
    const role = getRole(user);
    const status = getStatus(user);

    if (!userId) {
      alert("User ID not found.");
      return;
    }

    if (role === "admin") {
      alert("Admin user cannot be blocked.");
      return;
    }

    const shouldBlock = status !== "blocked";

    const confirmed = window.confirm(
      shouldBlock
        ? `Block "${getUserName(user)}"?`
        : `Unblock "${getUserName(user)}"?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(`block-${userId}`);

      await API.put(
        `/api/admin/users/${userId}/status`,
        {
          status: shouldBlock ? "blocked" : "active",
        }
      );

      setUsers((previousUsers) =>
        previousUsers.map((item) => {
          if (getUserId(item) !== userId) {
            return item;
          }

          return {
            ...item,
            status: shouldBlock ? "blocked" : "active",
            is_active: shouldBlock ? 0 : 1,
            blocked: shouldBlock,
            is_blocked: shouldBlock,
          };
        })
      );

      alert(
        shouldBlock
          ? "User blocked successfully."
          : "User unblocked successfully."
      );
    } catch (err) {
      console.error("Block User Error:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to change user status."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =====================================================
  // CONFIRM USER
  // =====================================================

  const confirmUser = async (user) => {
    const userId = getUserId(user);
    const role = getRole(user);

    if (!userId) {
      alert("User ID not found.");
      return;
    }

    if (role === "admin") {
      return;
    }

    try {
      setActionLoading(`confirm-${userId}`);

      await API.put(
        `/api/admin/users/${userId}/confirm`
      );

      setUsers((previousUsers) =>
        previousUsers.map((item) => {
          if (getUserId(item) !== userId) {
            return item;
          }

          return {
            ...item,
            is_confirmed: 1,
            confirmed: 1,
            email_verified: 1,
            is_verified: 1,
          };
        })
      );

      alert("User confirmed successfully.");
    } catch (err) {
      console.error("Confirm User Error:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to confirm user."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =====================================================
  // DISCOUNT MODAL
  // =====================================================

  const openDiscount = (user) => {
    setDiscountUser(user);
    setDiscount("");
    setDiscountMessage("");
    setDiscountError("");
  };

  const closeDiscount = () => {
    setDiscountUser(null);
    setDiscount("");
    setDiscountMessage("");
    setDiscountError("");
  };

  // =====================================================
  // APPLY DISCOUNT
  // =====================================================

  const giveDiscount = async () => {
    if (!discountUser) return;

    const userId = getUserId(discountUser);
    const value = Number(discount);

    setDiscountMessage("");
    setDiscountError("");

    if (!value || value < 1 || value > 100) {
      setDiscountError(
        "Please enter a discount between 1% and 100%."
      );
      return;
    }

    if (!userId) {
      setDiscountError("User ID not found.");
      return;
    }

    try {
      setActionLoading(`discount-${userId}`);

      const response = await API.post(
        `/api/admin/users/${userId}/discount`,
        {
          discount: value,
        }
      );

      console.log(
        "DISCOUNT RESPONSE:",
        response.data
      );

      setDiscountMessage(
        response.data?.message ||
          `${value}% discount applied successfully.`
      );

      // Keep modal open so user can see success message.
      // Automatically close after a short delay.
      setTimeout(() => {
        closeDiscount();
      }, 1800);
    } catch (err) {
      console.error("Discount Error:", err);

      setDiscountError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to apply discount."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="admin-users-page">

      {/* HEADER */}

      <section className="admin-users-header">

        <div className="admin-users-title">

          <span className="admin-users-mini">
            ADMIN PANEL
          </span>

          <h1>User Management</h1>

          <p>
            View, search and manage all registered
            Glow Beauty users.
          </p>

        </div>

        <div className="total-users-box">

          <div className="total-users-icon">
            👥
          </div>

          <div className="total-users-info">

            <strong>
              {users.length}
            </strong>

            <small>
              Total Users
            </small>

          </div>

        </div>

      </section>

      {/* USERS */}

      <section className="admin-users-list-section">

        <div className="users-list-heading">

          <span>
            GLOW BEAUTY USERS
          </span>

          <h2>
            All Users
          </h2>

          <p>
            Search and manage customer accounts.
          </p>

        </div>

        {/* SEARCH */}

        {!loading &&
          !error &&
          users.length > 0 && (

          <div className="admin-users-search-section">

            <div className="admin-users-search-title">

              <span>
                🔍
              </span>

              Search Users

            </div>

            <div className="admin-users-search-box">

              <span className="search-icon">
                🔍
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by name, email or phone number..."
                autoComplete="off"
              />

              {search && (

                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearch("")}
                >
                  ×
                </button>

              )}

            </div>

            <div className="admin-users-search-info">

              Showing{" "}
              <strong>
                {filteredUsers.length}
              </strong>{" "}
              of{" "}
              <strong>
                {users.length}
              </strong>{" "}
              users

            </div>

          </div>

        )}

        {/* LOADING */}

        {loading && (

          <div className="admin-users-loading">

            <div className="loading-icon">
              🌸
            </div>

            <p>
              Loading users...
            </p>

          </div>

        )}

        {/* ERROR */}

        {!loading && error && (

          <div className="admin-users-error">

            <div className="error-icon">
              ⚠️
            </div>

            <h3>
              Unable to Load Users
            </h3>

            <p>
              {error}
            </p>

            <button
              type="button"
              onClick={fetchUsers}
            >
              Try Again
            </button>

          </div>

        )}

        {/* EMPTY */}

        {!loading &&
          !error &&
          users.length === 0 && (

          <div className="admin-users-empty">

            <div className="admin-users-empty-icon">
              👥
            </div>

            <h3>
              No Users Found
            </h3>

            <p>
              No registered users were returned
              by the server.
            </p>

          </div>

        )}

        {/* NO SEARCH */}

        {!loading &&
          !error &&
          users.length > 0 &&
          filteredUsers.length === 0 && (

          <div className="admin-users-no-results">

            <div className="no-result-icon">
              🔍
            </div>

            <h3>
              No Matching User
            </h3>

            <p>
              No user matched "{search}".
            </p>

          </div>

        )}

        {/* TABLE */}

        {!loading &&
          !error &&
          filteredUsers.length > 0 && (

          <div className="admin-users-table-wrapper">

            <table className="admin-users-table">

              <thead>

                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Confirmation</th>
                  <th>Discount</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {filteredUsers.map((user) => {

                  const userId = getUserId(user);
                  const role = getRole(user);
                  const status = getStatus(user);
                  const confirmed =
                    isConfirmed(user);

                  const isAdmin =
                    role === "admin";

                  const isDeleting =
                    actionLoading ===
                    `delete-${userId}`;

                  const isBlocking =
                    actionLoading ===
                    `block-${userId}`;

                  const isConfirming =
                    actionLoading ===
                    `confirm-${userId}`;

                  return (

                    <tr key={userId}>

                      {/* USER */}

                      <td>

                        <div className="user-name-cell">

                          <div className="user-avatar">
                            {getInitial(user)}
                          </div>

                          <div className="user-name-info">

                            <strong>
                              {getUserName(user)}
                            </strong>

                            <small>
                              ID: {userId ?? "N/A"}
                            </small>

                          </div>

                        </div>

                      </td>

                      {/* EMAIL */}

                      <td>

                        <span className="user-email">
                          {user.email ||
                            "Not provided"}
                        </span>

                      </td>

                      {/* PHONE */}

                      <td>

                        <span className="user-phone">
                          {user.phone ||
                            user.phone_number ||
                            user.mobile ||
                            "Not provided"}
                        </span>

                      </td>

                      {/* ADDRESS */}

                      <td>

                        <span className="user-address">
                          {user.address ||
                            "Not provided"}
                        </span>

                      </td>

                      {/* ROLE */}

                      <td>

                        <span
                          className={`user-role-badge ${
                            isAdmin
                              ? "user-role-admin"
                              : ""
                          }`}
                        >
                          {role}
                        </span>

                      </td>

                      {/* STATUS */}

                      <td>

                        <span
                          className={`user-status-badge ${
                            status === "active"
                              ? "user-status-active"
                              : "user-status-inactive"
                          }`}
                        >

                          <span className="status-dot">
                            ●
                          </span>

                          {status}

                        </span>

                      </td>

                      {/* CONFIRMATION */}

                      <td>

                        {isAdmin ? (

                          <span className="user-status-badge user-status-active">
                            ✓ Confirmed
                          </span>

                        ) : confirmed ? (

                          <span className="user-status-badge user-status-active">
                            ✓ Confirmed
                          </span>

                        ) : (

                          <button
                            type="button"
                            className="confirm-user-btn"
                            disabled={isConfirming}
                            onClick={() =>
                              confirmUser(user)
                            }
                          >
                            {isConfirming
                              ? "..."
                              : "Confirm"}
                          </button>

                        )}

                      </td>

                      {/* DISCOUNT */}

                      <td>

                        {!isAdmin && (

                          <button
                            type="button"
                            className="discount-user-btn"
                            onClick={() =>
                              openDiscount(user)
                            }
                          >
                            🎟 Discount
                          </button>

                        )}

                      </td>

                      {/* ACTIONS */}

                      <td>

                        {!isAdmin && (

                          <div className="user-actions">

                            <button
                              type="button"
                              className="block-user-btn"
                              disabled={isBlocking}
                              onClick={() =>
                                toggleBlockUser(user)
                              }
                            >
                              {isBlocking
                                ? "..."
                                : status === "blocked"
                                ? "Unblock"
                                : "Block"}
                            </button>

                            <button
                              type="button"
                              className="delete-user-btn"
                              disabled={isDeleting}
                              onClick={() =>
                                deleteUser(user)
                              }
                            >
                              {isDeleting
                                ? "..."
                                : "Delete"}
                            </button>

                          </div>

                        )}

                      </td>

                    </tr>

                  );
                })}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* =====================================================
          DISCOUNT MODAL
      ===================================================== */}

      {discountUser && (

        <div
          className="discount-modal-overlay"
          onClick={(e) => {
            if (
              e.target === e.currentTarget &&
              !actionLoading
            ) {
              closeDiscount();
            }
          }}
        >

          <div className="discount-modal">

            <button
              type="button"
              className="discount-modal-close"
              onClick={closeDiscount}
              disabled={Boolean(actionLoading)}
            >
              ×
            </button>

            <div className="discount-modal-icon">
              🎟️
            </div>

            <h2>
              Apply Discount
            </h2>

            <p>
              Give a special discount to{" "}
              <strong>
                {getUserName(discountUser)}
              </strong>
            </p>

            <label>
              Discount Percentage
            </label>

            <div className="discount-input-wrapper">

              <input
                type="number"
                min="1"
                max="100"
                value={discount}
                onChange={(e) => {
                  setDiscount(e.target.value);
                  setDiscountMessage("");
                  setDiscountError("");
                }}
                placeholder="30"
                disabled={Boolean(actionLoading)}
              />

              <span>
                %
              </span>

            </div>

            {/* SUCCESS MESSAGE */}

            {discountMessage && (

              <div className="discount-success-message">
                ✓ {discountMessage}
              </div>

            )}

            {/* ERROR MESSAGE */}

            {discountError && (

              <div className="discount-error-message">
                ⚠️ {discountError}
              </div>

            )}

            <div className="discount-modal-actions">

              <button
                type="button"
                className="discount-cancel-btn"
                onClick={closeDiscount}
                disabled={Boolean(actionLoading)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="discount-save-btn"
                disabled={
                  Boolean(actionLoading) ||
                  !discount
                }
                onClick={giveDiscount}
              >
                {actionLoading ===
                `discount-${getUserId(
                  discountUser
                )}`
                  ? "Applying..."
                  : "Apply Discount"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminUsers;

