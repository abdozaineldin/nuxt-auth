<script setup lang="ts">
const { data, pending, error } = await useFetch("https://dummyjson.com/users");
const { logout } = useAuth();

const columns = [
  { accessorKey: "image", header: "" },
  { accessorKey: "firstName", header: "الاسم الأول" },
  { accessorKey: "lastName", header: "الاسم الأخير" },
  { accessorKey: "email", header: "الإيميل" },
  { accessorKey: "phone", header: "التليفون" },
];
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">Users</h1>

    <div v-if="pending" class="text-center py-10">Loading...</div>
    <div v-else-if="error" class="text-red-500 text-center py-10">Error!!!</div>

    <UCard v-else>
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-700 text-left">
            <th class="p-3"></th>
            <th class="p-3">First name</th>
            <th class="p-3">Last name</th>
            <th class="p-3">email</th>
            <th class="p-3">Phone number</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in data.users"
            :key="user.id"
            class="border-b border-gray-800 hover:bg-gray-800/50 transition"
          >
            <td class="p-3">
              <img :src="user.image" class="w-9 h-9 rounded-full" />
            </td>
            <td class="p-3">{{ user.firstName }}</td>
            <td class="p-3">{{ user.lastName }}</td>
            <td class="p-3">{{ user.email }}</td>
            <td class="p-3">{{ user.phone }}</td>
          </tr>
        </tbody>
      </table>

      <UButton block color="error" class="cursor-pointer mt-5" @click="logout">
        Logout
      </UButton>
    </UCard>
  </div>
</template>
