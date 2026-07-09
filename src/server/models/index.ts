import { Model, Document, FilterQuery, UpdateQuery } from "mongoose";

import { NextResponse } from "next/server";
import { ApiResponse } from "../../types/apiResponse";

interface SendResponseOptions<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string | null;
  status: number;
}

export function sendResponse<T>({
  success,
  message,
  data = undefined,
  error = null,
  status,
}: SendResponseOptions<T>) {
  const responseBody: ApiResponse<T> = {
    success,
    message,
    ...(data !== undefined && { data }),
    ...(error !== null && { error }),
  };

  return NextResponse.json(responseBody, { status });
}

// Find multiple documents with optional filters
export async function getData<T extends Document>(
  model: Model<T>,
  filter: FilterQuery<T> = {},
): Promise<T[]> {
  return await model.find(filter).exec();
}

// Find a single document by its ID
export async function getDataById<T extends Document>(
  model: Model<T>,
  id: string,
): Promise<T | null> {
  return await model.findById(id).exec();
}

// Create a new document
export async function addNewData<T extends Document>(
  model: Model<T>,
  data: Partial<Omit<T, keyof Document>>,
): Promise<T> {
  const entity = new model(data);
  return await entity.save();
}

// Update a document by ID
export async function updateDataById<T extends Document>(
  model: Model<T>,
  id: string,
  data: UpdateQuery<T>,
): Promise<T | null> {
  return await model
    .findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    })
    .exec();
}

// Delete a document by ID
export async function deleteDataById<T extends Document>(
  model: Model<T>,
  id: string,
): Promise<T | null> {
  return await model.findByIdAndDelete(id).exec();
}
