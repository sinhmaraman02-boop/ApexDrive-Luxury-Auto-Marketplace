import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { ApiError, asyncHandler } from '../utils/apiError.js';

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, corporateEntity, gstin } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email address already exists.');
  }

  const user = await User.create({
    name,
    email,
    password,
    phone: phone || '',
    corporateEntity: corporateEntity || '',
    gstin: gstin || '',
  });

  const token = signToken(user);

  res.status(201).json({
    success: true,
    message: 'Apex Black profile registered successfully.',
    token,
    user: user.toSafeObject(),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signToken(user);

  res.status(200).json({
    success: true,
    message: 'Authenticated with ApexMotors Enclave.',
    token,
    user: user.toSafeObject(),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user.toSafeObject(),
  });
});

export const updateMe = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'phone', 'corporateEntity', 'gstin', 'address'];
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      if (field === 'address' && typeof req.body.address === 'object') {
        req.user.address = { ...req.user.address?.toObject?.(), ...req.body.address };
      } else {
        req.user[field] = req.body[field];
      }
    }
  }

  await req.user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    user: req.user.toSafeObject(),
  });
});
