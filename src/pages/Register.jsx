import Form from "../components/Form";

function Register() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            {/* We pass the Django register endpoint and the method 'register' */}
            <Form route="/api/user/register/" method="register" />
        </div>
    );
}

export default Register;