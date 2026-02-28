/* eslint-disable @typescript-eslint/no-explicit-any */
// controllers/auth.controller.ts
import { NextRequest, NextResponse } from "next/server";
import { registerUserService,
  credentialsLoginService,
  googleLoginService, } from "../services/userService";


export const authController = async (req: NextRequest) => {
  try {
    const body = await req.json();
    let user;

    switch (body.type) {
      case "register":
        user = await registerUserService(body);
        break;

      case "credentials":
        user = await credentialsLoginService(body);
        break;

      case "google":
        user = await googleLoginService(body);
        break;

      default:
        return NextResponse.json(
          { message: "Invalid auth type" },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
};
