import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.createUserIntoDb(req.body);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "user create successfully",
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Something went wrong!!",
      data: error,
    });
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.loginUserIntoDb(req.body);
    res.cookie("token", result.token, {
      secure: false,
      httpOnly: true,
      sameSite: "strict",
    });

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "user login successfully",
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 201,
      success: false,
      message: "Something went wrong!!",
      data: error,
    });
  }
};

export const AuthController = {
  // Add controller methods here
  createUser,
  loginUser,
};
