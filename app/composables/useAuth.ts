interface User {
  username: string;
  password: string;
}

export const useAuth = () => {
  const user = useState<User | null>("auth_user", () => null);
  const isLoggedIn = computed(() => !!user.value);

  const fetchUser = async () => {
    try {
      user.value = await $fetch<User>("/api/auth/me");
    } catch (error) {
      user.value = null;
    }
  };

  const logIn = async (username: string, password: string) => {
    await $fetch("/api/auth/login", {
      method: "post",
      body: {
        username,
        password,
      },
    });

    await fetchUser();
  };

  const logout = async () => {
    await $fetch("/api/auth/logout", { method: "post" });
    user.value = null;
    await navigateTo("/login");
  };

  return { user, isLoggedIn, fetchUser, logIn, logout };
};
