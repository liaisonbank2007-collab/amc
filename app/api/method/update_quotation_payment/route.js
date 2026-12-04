
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const { quotation_id, utr_no, amount, date } = body;

    if (!quotation_id || !utr_no || !amount || !date) {
      return NextResponse.json(
        {
          success: false,
          message: "All payment details are required.",
        },
        { status: 400 }
      );
    }

    const frappeUrl =
      "https://liaisonbank.frappe.cloud/api/method/update_quotation_payment";

    const token = "token 592d628310f9ca4:a7f40b20f9cbeb5";

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment API configuration is missing.",
        },
        { status: 500 }
      );
    }

    const response = await fetch(frappeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `token ${token}`,
      },
      body: JSON.stringify({
        quotation_id,
        utr_no,
        amount: Number(amount),
        date,
      }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message:
            result.message ||
            result.exception ||
            "Frappe payment API request failed.",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment details submitted successfully.",
      data: result,
    });
  } catch (error) {
    console.error("Quotation Payment API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process payment details.",
      },
      { status: 500 }
    );
  }
}
