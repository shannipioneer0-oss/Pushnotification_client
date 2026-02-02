import { NextResponse } from "next/server";

export async function POST(request) {

  const body = await request.json();
  const { username, status ,appId ,appName , logintype ,notification_status ,mobile } = body;

  // 🔐 Validate credentials (replace with DB check)
  if (username && status === "active") {
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    // ✅ SET COOKIE
    response.cookies.set("auth", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

     response.cookies.set("username", body.username, {
    httpOnly: false, // readable on server
    path: "/",
  });

  response.cookies.set("status",   body.status, {
    httpOnly: false,
    path: "/",
  });

  response.cookies.set("appId",   body.appId, {
    httpOnly: false,
    path: "/",
  });

  response.cookies.set("appName",   body.appName, {
    httpOnly: false,
    path: "/",
  });


  response.cookies.set("logintype",   body.logintype, {
    httpOnly: false,
    path: "/",
  });

  response.cookies.set("notification_status",   body.notification_status, {
    httpOnly: false,
    path: "/",
  });

  response.cookies.set("mobile",   body.mobile, {
    httpOnly: false,
    path: "/",
  });


    return response;
  }

  return NextResponse.json(
    { success: false, message: "Invalid credentials" },
    { status: 401 }
  );
}
