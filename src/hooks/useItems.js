import { useCallback, useEffect, useState } from "react";
import { getItems } from "../services/api";

export default function useItems() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getItems();
            setItems(data);
        } catch (e) {
            setError(
                e.message || "The wardrobe service is unavailable."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return {
        items,
        setItems,
        loading,
        error,
        reload: load,
    };
}