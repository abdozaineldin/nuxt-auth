<script setup lang="ts">
const { user, logout } = useAuth();
</script>

<template>
  <div class="min-h-screen p-6 max-w-2xl mx-auto">
    <UCard>
      <template #header>
        <h1 class="text-lg font-bold">Dashboard</h1>
      </template>

      <div class="space-y-3">
        <p v-if="user">Hello {{ user.username }}</p>

        <NuxtLink to="/dashboard/user">
          <UButton class="mb-3 cursor-pointer" block variant="outline"
            >All users</UButton
          >
        </NuxtLink>

        <UButton block color="error" class="cursor-pointer" @click="logout">
          Logout
        </UButton>
      </div>
    </UCard>
  </div>
</template>

