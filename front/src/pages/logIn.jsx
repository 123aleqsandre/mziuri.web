import "./Login.css";

function Login() {
  return (
    <div className="login-page">

      <div className="login-box">

        <h1>ავტორიზაცია</h1>

        <input type="email" placeholder="ელ-ფოსტა" />
        <input type="password" placeholder="პაროლი" />

        <button>შესვლა</button>

      </div>

    </div>
  );
}

export default Login;