import Form from "../components/Form";

function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            {/* We pass the Django token endpoint and the method 'login' */}
            <Form route="/api/token/" method="login" />
        </div>
    );
}

export default Login;