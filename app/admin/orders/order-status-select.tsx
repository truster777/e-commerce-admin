"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const STATUSES = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

export function OrderStatusSelect({
    orderId,
    currentStatus,
}: {
    orderId: string;
    currentStatus: string;
}) {
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);

    async function handleChange(status: string) {
        setIsSaving(true);
        await fetch(`/api/admin/orders/${orderId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        });
        router.refresh();
        setIsSaving(false);
    }

    return (
        <select
            value={currentStatus}
            onChange={(e) => handleChange(e.target.value)}
            disabled={isSaving}
            className="rounded-full border border-line px-3 py-1.5 text-xs font-mono disabled:opacity-50"
        >
            {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
            ))}
        </select>
    );
}