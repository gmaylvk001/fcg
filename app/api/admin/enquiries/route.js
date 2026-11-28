import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "../../../../lib/admin-auth";

export const runtime = "nodejs";

const dataFile = path.join(process.cwd(), "data", "enquiries.json");
const allowedPageSizes = [10, 25, 50];

function dateBoundary(value, endOfDay = false) {
  if (!value) {
    return null;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  const calendarDate = new Date(Date.UTC(year, month - 1, day));
  if (calendarDate.toISOString().slice(0, 10) !== value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000+05:30`);
  if (endOfDay) {
    date.setUTCDate(date.getUTCDate() + 1);
  }

  return date;
}

export async function GET(request) {
  if (!await isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
  }

  const { searchParams } = new URL(request.url);
  const search = (searchParams.get("search") || "").trim().toLocaleLowerCase();
  const interest = (searchParams.get("interest") || "").trim();
  const fromValue = searchParams.get("from") || "";
  const toValue = searchParams.get("to") || "";
  const fromDate = dateBoundary(fromValue);
  const toExclusiveDate = dateBoundary(toValue, true);
  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
  const requestedPageSize = Number.parseInt(searchParams.get("pageSize") || "10", 10);
  const pageSize = allowedPageSizes.includes(requestedPageSize) ? requestedPageSize : 10;

  if ((fromValue && !fromDate) || (toValue && !toExclusiveDate)) {
    return NextResponse.json({ error: "Enter valid date filters." }, { status: 400 });
  }

  if (fromDate && toExclusiveDate && fromDate >= toExclusiveDate) {
    return NextResponse.json({ error: "The end date must be on or after the start date." }, { status: 400 });
  }

  try {
    let enquiries = [];

    try {
      const contents = await readFile(dataFile, "utf8");
      const parsed = JSON.parse(contents);
      if (!Array.isArray(parsed)) {
        throw new Error("Enquiry data must be an array.");
      }
      enquiries = parsed;
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    const filteredEnquiries = enquiries
      .filter((enquiry) => {
        const matchesSearch = !search || [enquiry.name, enquiry.phone, enquiry.email]
          .some((value) => String(value || "").toLocaleLowerCase().includes(search));
        const matchesInterest = !interest || enquiry.interest === interest;
        const createdAt = new Date(enquiry.createdAt);
        const matchesFrom = !fromDate || createdAt >= fromDate;
        const matchesTo = !toExclusiveDate || createdAt < toExclusiveDate;

        return matchesSearch && matchesInterest && matchesFrom && matchesTo;
      })
      .sort((left, right) => String(right.createdAt).localeCompare(String(left.createdAt)));

    const total = filteredEnquiries.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(page, totalPages);
    const pageEnquiries = filteredEnquiries.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    return NextResponse.json({
      enquiries: pageEnquiries,
      pagination: { page: currentPage, pageSize, total, totalPages },
    });
  } catch (error) {
    console.error("Unable to read enquiries for admin:", error);
    return NextResponse.json({ error: "Unable to load enquiries." }, { status: 500 });
  }
}
