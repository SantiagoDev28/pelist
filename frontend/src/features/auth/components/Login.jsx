import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import AuthService from "../../../services/authService";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try {
            const res = await AuthService.loginUser(email, password);

            localStorage.setItem("token", res.token);
            localStorage.setItem("userId", res.user.id);

            if (res) {
                setMessage("Inicio de sesión exitoso");
                navigate("/dashboard");
                console.error(res); 
            } else {
                setMessage("Credenciales inválidas o error en el servidor");
            }
        } catch (err) {
            console.error("Login error:", err.response?.data || err.message);
            setMessage(
                err.response?.data?.message ||
                    "Ocurrió un error al iniciar sesión"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm p-6 border border-gray-200 rounded-lg shadow"
            >
                <h2 className="text-red-700 mb-4 text-center text-3xl font-semibold san-serif">
                    PeList
                </h2>
                <div className="flex flex-col gap-3">
                    <label className="text-sm">
                        <div className="mb-1 text-gray-700">Correo</div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            required
                            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                        />
                    </label>
                    <label className="text-sm">
                        <div className="mb-1 text-gray-700">Contraseña</div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                        />
                    </label>
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-1 rounded-md bg-red-900 px-3 py-2 text-white disabled:opacity-60"
                    >
                        {loading ? "Ingresando..." : "Ingresar"}
                    </button>
                    {message && (
                        <div className="mt-2 text-center text-sm text-gray-700">
                            {message}
                        </div>
                    )}
                    <div className="text-center pt-4">
                        <p className="text-[#B0B3B8]">
                            ¿No tienes una cuenta?{" "}
                            <Link
                                to="/register"
                                className="font-semibold text-red-500 hover:text-red-900 transition-colors duration-200 underline decoration-2 underline-offset-2"
                            >
                                Regístrese aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Login;
