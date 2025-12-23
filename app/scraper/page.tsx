"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function ScraperPage() {
    useEffect(() => {
        // Redirect to the main page which has the scraper functionality
        redirect("/");
    }, []);

    return null;
}
