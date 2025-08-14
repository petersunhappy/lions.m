const [rememberMe, setRememberMe] = useState(false);

async function handleLogin(e: React.FormEvent) {
  e.preventDefault();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    toast.error("Login inválido");
    return;
  }

  if (rememberMe) {
    localStorage.setItem("session", JSON.stringify(data.session));
  } else {
    sessionStorage.setItem("session", JSON.stringify(data.session));
  }

  navigate("/dashboard");
}
