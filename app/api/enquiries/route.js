import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "enquiries.json");

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const interest = String(body.interest ?? "").trim();
    const consent = body.consent === true;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and mobile number are required." },
        { status: 400 },
      );
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "Enter a valid 10-digit Indian mobile number." },
        { status: 400 },
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: "Consent is required." },
        { status: 400 },
      );
    }

    await mkdir(dataDirectory, { recursive: true });

    let enquiries = [];
    try {
      const existingData = await readFile(dataFile, "utf8");
      const parsedData = JSON.parse(existingData);
      if (Array.isArray(parsedData)) {
        enquiries = parsedData;
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    enquiries.push({
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      interest,
      consent,
      createdAt: new Date().toISOString(),
    });

    await writeFile(dataFile, JSON.stringify(enquiries, null, 2), "utf8");

    return NextResponse.json(
      { message: "Enquiry saved successfully." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to save enquiry:", error);
    return NextResponse.json(
      { error: "Unable to save your enquiry. Please try again." },
      { status: 500 },
    );
  }
}
