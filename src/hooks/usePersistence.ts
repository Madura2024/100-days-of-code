import { useState, useEffect } from 'react';

const API_BASE = "http://localhost:8000";

export const usePersistence = () => {
    const [db, setDb] = useState<Record<string, { status: string; code: string }>>({});
    const [loading, setLoading] = useState(true);

    const fetchDays = async () => {
        try {
            const response = await fetch(`${API_BASE}/days`);
            const data = await response.json();
            setDb(data);
        } catch (error) {
            console.error("Failed to fetch days:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateDay = async (dayId: number, status: string, code: string) => {
        try {
            await fetch(`${API_BASE}/days/${dayId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status, code }),
            });
            await fetchDays(); // Refresh
        } catch (error) {
            console.error("Failed to update day:", error);
        }
    };

    useEffect(() => {
        fetchDays();
    }, []);

    return { db, loading, updateDay, refresh: fetchDays };
};
