
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";

const getCreated = (user) =>
    user?.createdAt || user?.created_at;

function formatDateTime(value) {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Not available";

    return (
        date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }) +
        ", " +
        date.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit"
        })
    );
}

export default function Dashboard() {
    const { user, updateUser, logout } = useAuth();
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        let active = true;

        api.get("/auth/me")
            .then((res) => {
                if (active) {
                    updateUser(res.data.user || res.data);
                }
            })
            .catch(() => {
                if (active) {
                    logout();
                    navigate("/login");
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    if (loading || !user) {
        return <p className="loading">Loading...</p>;
    }

    const isAdmin = user.role === "admin";

    return (
        <DashboardLayout>
            <h1 className="welcome">
                Welcome, {user.name} 👋
            </h1>

            <p className="muted">
                {isAdmin
                    ? "Manage students, courses and system activities."
                    : "View your courses, assignments and attendance."}
            </p>

            <div className="stats">
                <div className="stat">
                    <span className="stat-icon blue">👤</span>
                    <div>
                        <small>Name</small>
                        <strong>{user.name}</strong>
                    </div>
                </div>

                <div className="stat">
                    <span className="stat-icon green">🛡️</span>
                    <div>
                        <small>Role</small>
                        <strong>{isAdmin ? "Admin" : "Student"}</strong>
                    </div>
                </div>

                <div className="stat wide">
                    <span className="stat-icon orange">🕒</span>
                    <div>
                        <small>Account created</small>
                        <strong>{formatDateTime(getCreated(user))}</strong>
                    </div>
                </div>
            </div>

            {isAdmin ? (
                <>
                    <div className="stats">
                        <div className="stat">
                            <span className="stat-icon blue">👥</span>
                            <div>
                                <small>Total Students</small>
                                <strong>240</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon green">📘</span>
                            <div>
                                <small>Active Courses</small>
                                <strong>12</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon orange">➕</span>
                            <div>
                                <small>New Students</small>
                                <strong>38</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon purple">📊</span>
                            <div>
                                <small>Reports</small>
                                <strong>13</strong>
                            </div>
                        </div>
                    </div>

                    <div className="panel">
                        <div className="panel-head">
                            <h3>Student Management</h3>
                            <Link to="/students" className="btn btn-primary">
                                Manage Students
                            </Link>
                        </div>

                        <p>
                            Create, view, update and delete student records.
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <div className="stats">
                        <div className="stat">
                            <span className="stat-icon blue">📘</span>
                            <div>
                                <small>My Courses</small>
                                <strong>6</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon green">📝</span>
                            <div>
                                <small>Assignments</small>
                                <strong>30</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon purple">✅</span>
                            <div>
                                <small>Completed</small>
                                <strong>15</strong>
                            </div>
                        </div>

                        <div className="stat">
                            <span className="stat-icon orange">📊</span>
                            <div>
                                <small>Attendance</small>
                                <strong>99%</strong>
                            </div>
                        </div>
                    </div>

                    <div className="panel">
                        <h3>Recent Announcements</h3>

                        <div className="announce">
                            <span>📢</span>
                            <div>
                                <b>Semester Exam Schedule</b>
                                <p>
                                    The semester exam schedule has been released.
                                    Please check your email.
                                </p>
                            </div>
                            <time>08 May 2026</time>
                        </div>

                        <div className="announce">
                            <span>📢</span>
                            <div>
                                <b>New Course Materials</b>
                                <p>
                                    Study materials for Database Systems
                                    have been uploaded.
                                </p>
                            </div>
                            <time>05 May 2026</time>
                        </div>
                    </div>
                </>
            )}

            <p className="note">
                Dashboard statistics and announcements are sample data
                until their respective modules are connected.
            </p>
        </DashboardLayout>
    );
}
