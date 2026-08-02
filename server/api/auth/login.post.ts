export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  try {
    const response = await $fetch<{ accessToken: string }>(
      "https://dummyjson.com/auth/login",
      {
        method: "post",
        body: {
          username: body.username,
          password: body.password,
        },
      },
    );

    setCookie(event, "auth_token", response.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true };
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: "password or email not correct",
    });
  }
});
