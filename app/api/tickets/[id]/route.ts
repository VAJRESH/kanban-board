import { dbConnect } from "@/server/lib/db";
import { deleteDataById, sendResponse, updateDataById } from "@/server/models";
import Ticket from "@/server/models/ticket.models";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const updated = await updateDataById(Ticket, id, body);

    if (!updated)
      return sendResponse({
        success: false,
        message: "Not found",
        status: 404,
      });
    return sendResponse({
      success: true,
      message: "Ticket updated",
      data: updated,
      status: 200,
    });
  } catch (err: any) {
    return sendResponse({
      success: false,
      message: "Update error",
      error: err.message,
      status: 400,
    });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await deleteDataById(Ticket, id);

    if (!deleted)
      return sendResponse({
        success: false,
        message: "Not found",
        status: 404,
      });
    return sendResponse({
      success: true,
      message: "Ticket deleted",
      data: deleted,
      status: 200,
    });
  } catch (err: any) {
    return sendResponse({
      success: false,
      message: "Delete error",
      error: err.message,
      status: 500,
    });
  }
}
