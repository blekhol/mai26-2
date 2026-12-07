import { useEffect, useState } from "react";

export default function CakeList() {
    const [cakeLista, setCakeLista] = useState<Cake[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    type CakeType = "chocolate" | "strawberry" | "drummer";

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactoseFree: Boolean;
    }
    const API = "http://localhost:3000/cakes";

    useEffect(() => {
        async function betolt() {
            try {
                const response = await fetch(API);
                if (!response.ok) {
                    throw new Error("hiba")
                }
                const data = await response.json() as Cake[];

                setCakeLista(data);
            }
            catch (error) {
                setError(
                    error instanceof Error ? error.message : "Ismeretlen hiba"
                );
            }
            finally {
                setLoading(false);
            }
        }
        betolt()
    }, [])

    if (loading) {
        return <p>Töltés</p>;
    }
    return (
        <>
            <h2>Sütemények listája</h2>
            {cakeLista.length == 0 ? <p>Nincs torta</p> : cakeLista.map(c => (
                <p key={c.id}>{c.name}</p>
            ))}
            <p>{error}</p>
        </>
    )
}