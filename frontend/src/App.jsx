import { useEffect, useState } from "react";
import { api } from "./api/client.js";
import HomePage from "./pages/HomePage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProgressDashboard from "./pages/ProgressDashboard.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import RoadmapGeneratorPage from "./pages/RoadmapGeneratorPage.jsx";
import RoadmapViewPage from "./pages/RoadmapViewPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import StudentInputPage from "./pages/StudentInputPage.jsx";

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [inputs, setInputs] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [chosenRoadmap, setChosenRoadmap] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/auth/me")
      .then(({ user: sessionUser }) => {
        setUser(sessionUser);
        setPage("home");
        return api("/roadmaps");
      })
      .then(({ roadmaps: savedRoadmaps, chosen }) => {
        setRoadmaps(savedRoadmaps);
        setChosenRoadmap(chosen);
      })
      .catch(() => {});
  }, []);

  async function register(formData) {
    await api("/auth/register", { method: "POST", body: JSON.stringify(formData) });
    setMessage("Account created. Please login.");
    setPage("login");
  }

  async function login(formData) {
    const { user: loggedInUser } = await api("/auth/login", { method: "POST", body: JSON.stringify(formData) });
    const { roadmaps: savedRoadmaps, chosen } = await api("/roadmaps");
    setUser(loggedInUser);
    setRoadmaps(savedRoadmaps);
    setChosenRoadmap(chosen);
    setMessage("");
    setPage("home");
  }

  async function logout() {
    await api("/auth/logout", { method: "POST" });
    setUser(null);
    setRoadmaps([]);
    setChosenRoadmap(null);
    setPage("landing");
  }

  async function generateRoadmaps(nextInputs = inputs) {
    const { roadmaps: generated } = await api("/roadmaps/generate", {
      method: "POST",
      body: JSON.stringify(nextInputs)
    });
    setInputs(nextInputs);
    setRoadmaps(generated);
    setChosenRoadmap(null);
    setPage("roadmap");
  }

  async function chooseRoadmap(id) {
    const { roadmap } = await api(`/roadmaps/${id}/choose`, { method: "POST" });
    setChosenRoadmap(roadmap);
    setRoadmaps((items) => items.map((item) => ({ ...item, chosen: item.id === roadmap.id })));
    setPage("view");
  }

  async function toggleTopic(topicId, completed) {
    const { roadmap } = await api(`/roadmaps/${chosenRoadmap.id}/topics/${topicId}`, {
      method: "PATCH",
      body: JSON.stringify({ completed })
    });
    setChosenRoadmap(roadmap);
  }

  async function deleteRoadmap() {
    if (!chosenRoadmap) return;
    await api(`/roadmaps/${chosenRoadmap.id}`, { method: "DELETE" });
    const { roadmaps: savedRoadmaps, chosen } = await api("/roadmaps");
    setRoadmaps(savedRoadmaps);
    setChosenRoadmap(chosen);
    setPage("home");
  }

  async function saveSettings(settings) {
    const { user: updatedUser } = await api("/auth/settings", {
      method: "PATCH",
      body: JSON.stringify(settings)
    });
    setUser(updatedUser);
    return updatedUser;
  }

  async function deleteAccount() {
    await api("/auth/account", { method: "DELETE" });
    setUser(null);
    setRoadmaps([]);
    setChosenRoadmap(null);
    setPage("landing");
  }

  const common = { user, page, setPage, onLogout: logout };

  if (page === "register") return <RegisterPage onRegister={register} onLogin={() => setPage("login")} message={message} />;
  if (page === "login") return <LoginPage onLogin={login} onRegister={() => setPage("register")} message={message} />;
  if (!user) return <LandingPage onStart={() => setPage("register")} onLogin={() => setPage("login")} />;
  if (page === "input") return <StudentInputPage {...common} onSubmit={generateRoadmaps} />;
  if (page === "roadmap") return <RoadmapGeneratorPage {...common} roadmaps={roadmaps} onChoose={chooseRoadmap} onGenerateAgain={() => generateRoadmaps(inputs)} />;
  if (page === "view") return <RoadmapViewPage {...common} roadmap={chosenRoadmap} onToggleTopic={toggleTopic} onDeleteRoadmap={deleteRoadmap} />;
  if (page === "progress") return <ProgressDashboard {...common} roadmap={chosenRoadmap} />;
  if (page === "profile") return <ProfilePage {...common} />;
  if (page === "settings") return <SettingsPage {...common} onSave={saveSettings} onDeleteAccount={deleteAccount} />;
  return <HomePage {...common} roadmap={chosenRoadmap} />;
}
