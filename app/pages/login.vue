<script setup lang="ts">
const { logIn } = useAuth();

const username = ref("");
const password = ref("");
const errormsg = ref("");
const loading = ref(false);

async function handleLogin() {
  errormsg.value = "";
  loading.value = true;
  try {
    await logIn(username.value, password.value);

    navigateTo("/dashboard");
  } catch (error) {
    errormsg.value = "username or password incorrect";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen">
    <UCard class="w-full max-w-sm">
      <h1 class="text-lg font-bold text-center">Log In</h1>

      <form class="space-y-4 mt-4" @submit.prevent="handleLogin" action="">
        <UInput
          v-model="username"
          type="text"
          placeholder="username"
          class="w-full"
        />
        <UInput
          v-model="password"
          type="password"
          placeholder="password"
          class="w-full"
        />
        <p v-if="errormsg" class="text-red-500 text-sm">
          {{ errormsg }}
        </p>
        <UButton block type="submit" :loading="loading" class="cursor-pointer">
          LogIn
        </UButton>
      </form>
    </UCard>
  </div>
</template>

<style scoped></style>
