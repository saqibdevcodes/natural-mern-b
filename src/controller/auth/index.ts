// import type { Request Response as res } from "express";
import type { Request as req, Response as res } from "express";
import { prisma, generateToken, compareToken } from "../../libs/index.ts";
import { hashPassword, comparePassword } from "../../service/auth/index.ts";
import "colors";
import { log } from "node:console";
export const register = async (req: req, res: res) => {
  const { firstName, lastName, email, password, age, role } = req.body;
  const errors: string[] = [];

  if (!firstName) errors.push("First name is required");
  if (!lastName) errors.push("Last name is required");
  if (!email) errors.push("Email is required");
  if (!password) errors.push("Password is required");
  if (!age) errors.push("Age is required");
  //   if (!role) errors.push("Role is required");

  if (errors.length > 0) {
    return res.status(400).json({
      status: "fail",
      errors,
    });
  }

  const hashedPassword = await hashPassword(password, 12);

  const user = {
    firstName,
    lastName,
    email,
    password: hashedPassword,
    age,
    role,
  };

  const newUser = await prisma.user.create({
    data: user,
  });

  res.status(201).json({
    status: "success",
    data: {
      user: newUser,
    },
  });
};

export const login = async (req: req, res: res) => {
  const { email, password } = req.body;

  const errors: String[] = [];
  if (!email) errors.push("Email is Required");
  if (!password) errors.push("Password is Required");

  if (errors.length > 0) {
    res.json({
      errors,
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user)
    res.json({
      error: "User Not Found",
    });
  else {
    const comparedPassword = await comparePassword(password, user.password); //comapre the password of the

    if (!comparedPassword) {
      res.json({
        error: "Invalid Credentials",
      });
    } else {
      const token = generateToken({
        userID: user.id,
        email: user.email,
      });
      res.json({
        status: 200,
        token: token,
        user: user,
        message: "Login Successfull",
      });
    }
  }
};

export const logout = (req: req, res: res) => {
  //this is the logout function
  res.send("HI from controller logout");
};

export const forgetPassword = (req: req, res: res) => {
  //this is the forget password function
  res.send("HI from controller forget password");
};

export const resetPassword = (req: req, res: res) => {
  //this is the reset password function
  res.send("HI from controller reset password");
};

export const getProfile = async (req: req, res: res) => {
  const { id: userID } = req.body;

  if (!userID) return res.json({ error: "user (id) is required" });

  const profileData = await prisma.user.findUnique({
    where: { id: userID },
  });

  if (!profileData) return res.json({ error: "The profile is not founded" });
  else {
    res.json({
      status: 200,
      message: "Successfully profile data retrieved",
      data: profileData,
    });
  }
};

export const updateProfile = (req: req, res: res) => {
  //this is the update profile function
  res.send("HI from controller update profile");
};

export const changePassword = async (req: req, res: res) => {
  const { oldPassword, newPassword, userId } = req.body;

  const error: string[] = [];

  if (!oldPassword) error.push("Old password is required");
  if (!newPassword) error.push("New password is required");

  if (error.length > 0)
    return res.json({
      error: error,
    });
  else {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        password: true,
      },
    });
    if (!user) return res.json({ error: "User Not Found" });
    else {
      const comparedPassword = await comparePassword(
        oldPassword,
        user.password,
      );
      if (!comparedPassword)
        return res.json({
          error: "Given old Password does not match with the actual password",
        });
      else {
        const passwordChanged = await prisma.user.update({
          where: {
            id: userId,
          },
          data: {
            password: await hashPassword(newPassword, 12),
          },
        });
        if (!passwordChanged)
          res.json({ error: "Password could not be changed" });
        else
          res.json({
            status: 200,
            message: "Password changed successfully",
            data: user,
          });
      }
    }
  }
};

export const deleteAccount = (req: req, res: res) => {
  //this is the delete account function
  res.send("HI from controller delete account");
};

export const verifyEmail = (req: req, res: res) => {
  //this is the verify email function
  res.send("HI from controller verify email");
};

export const resendVerificationEmail = (req: req, res: res) => {
  //this is the resend verification email function
  res.send("HI from controller resend verification email");
};
