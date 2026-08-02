export default defineNuxtRouteMiddleware(async (to) => {
  const publicPages = ["/login"];
  const { isLoggedIn, fetchUser, user } = useAuth();

  if (!user.value) {
    await fetchUser();
  }

  if (!isLoggedIn.value && !publicPages.includes(to.path)) {
    return navigateTo("/login");
  }

  if (isLoggedIn.value && to.path === "/login") {
    return navigateTo("/dashboard");
  }
});
