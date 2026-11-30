import { lazy, Suspense } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import PageLoader from "./components/PageLoader";

import Landing from "./pages/Landing";

// Lazy-loaded pages

const Login = lazy(() => import("./pages/Login"));

const Signup = lazy(() => import("./pages/Signup"));

const DashboardLayout = lazy(
    () => import("./layouts/DashboardLayout")
);

const Dashboard = lazy(
    () => import("./pages/Dashboard")
);

const FaceEmotion = lazy(
    () => import("./pages/FaceEmotion")
);

const TextEmotion = lazy(
    () => import("./pages/TextEmotion")
);

const VoiceEmotion = lazy(
    () => import("./pages/VoiceEmotion")
);

const MoodTracker = lazy(
    () => import("./pages/MoodTracker")
);

const Journal = lazy(
    () => import("./pages/Journal")
);

const Chatbot = lazy(
    () => import("./pages/Chatbot")
);

const Analytics = lazy(
    () => import("./pages/Analytics")
);

function App() {
    return (
        <BrowserRouter>

            <AuthProvider>

                <Suspense fallback={<PageLoader />}>

                    <Routes>

                        <Route
                            path="/"
                            element={<Landing />}
                        />

                        <Route
                            path="/login"
                            element={
                                <PublicRoute>
                                    <Login />
                                </PublicRoute>
                            }
                        />

                        <Route
                            path="/signup"
                            element={
                                <PublicRoute>
                                    <Signup />
                                </PublicRoute>
                            }
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <DashboardLayout />
                                </ProtectedRoute>
                            }
                        >

                            <Route
                                index
                                element={<Dashboard />}
                            />

                            <Route
                                path="face"
                                element={<FaceEmotion />}
                            />

                            <Route
                                path="text"
                                element={<TextEmotion />}
                            />

                            <Route
                                path="voice"
                                element={<VoiceEmotion />}
                            />

                            <Route
                                path="mood"
                                element={<MoodTracker />}
                            />

                            <Route
                                path="journal"
                                element={<Journal />}
                            />

                            <Route
                                path="chatbot"
                                element={<Chatbot />}
                            />

                            <Route
                                path="analytics"
                                element={<Analytics />}
                            />

                            <Route
                                path="*"
                                element={
                                    <Navigate
                                        to="/dashboard"
                                        replace
                                    />
                                }
                            />

                        </Route>

                        <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                        />

                    </Routes>

                </Suspense>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;