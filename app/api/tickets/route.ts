import { dbConnect } from "@/server/lib/db";
import Ticket from "@/server/models/ticket.models";
import { addNewData, getData, sendResponse } from "@/server/models";

export async function GET() {
  try {
    await dbConnect();
    // Pass the Ticket model into the generic find function
    const tickets = await getData(Ticket);

    return sendResponse({
      success: true,
      message: "Tickets retrieved successfully",
      data: tickets,
      status: 200,
    });
  } catch (error: any) {
    return sendResponse({
      success: false,
      message: "Failed to retrieve tickets",
      error: error.message,
      status: 500,
    });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    // Pass the Ticket model and payload into the generic create function
    const newTicket = await addNewData(Ticket, body);

    return sendResponse({
      success: true,
      message: "Ticket created successfully",
      data: newTicket,
      status: 201,
    });
  } catch (error: any) {
    return sendResponse({
      success: false,
      message: "Failed to create ticket",
      error: error.message,
      status: 400,
    });
  }
}
