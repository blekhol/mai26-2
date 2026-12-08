import { useEffect, useState, type SubmitEvent } from "react";

export default function CakeList() {
    const [cakeLista, setCakeLista] = useState<Cake[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [meret, setMeret] = useState(0);
    const [fajta, setFajta] = useState<CakeType>("chocolate");
    const [lactoseFree, setLactoseFree] = useState(false);

    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");

    type CakeType = "chocolate" | "strawberry" | "drummer";

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactoseFree: boolean;
    }
    const API = "http://localhost:3000/cakes";

    async function adatFelvetel(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormError("");
        setFormSuccess("");

        if (!name.trim()) {
            setFormError("A sütemény neve kötelező");
            return;
        }

        const uj = {
            name: name.trim(),
            price: price,
            meret: meret,
            fajta: fajta,
            lactoseFree: lactoseFree
        }

        try {
            const response = await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(uj)
            });
            if (!response.ok) {
                throw new Error("Hiba felvételkor");
            }

            const mentett = await response.json() as Cake;

            setCakeLista(elozo => [...elozo, mentett]);
            setName("");
            setPrice(0);
            setMeret(0);
            setFajta("chocolate");
            setLactoseFree(false);
            setFormSuccess("Sikeres mentés");
        }
        catch (error) {
            setFormError(
                error instanceof Error ? error.message : "ismeretlen hiba"
            );
        }
    }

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
            <h2>Felvétel</h2>

            <form onSubmit={adatFelvetel}>
                <label htmlFor="name">Név: </label>
                <input type="text" name="name" value={name}
                    onChange={(e) => setName(e.target.value)} />
                <br />
                <label htmlFor="price">Ár: </label>
                <input type="number" name="price" value={price}
                    onChange={(e) => setPrice(parseInt(e.target.value))} />
                <br />
                <label htmlFor="meret">Méret: </label>
                <input type="number" name="meret" value={meret}
                    onChange={(e) => setMeret(parseInt(e.target.value))} />
                <br />
                <label htmlFor="fajta">
                    <select name="fajta" value={fajta}
                        onChange={(e) => setFajta(e.target.value as CakeType)}>
                        <option value="chocolate">Chocolate</option>
                        <option value="strawberry">Strawberry</option>
                        <option value="drummer">Drummer</option>
                    </select>
                </label>
                <br />
                <label htmlFor="lactoseFree">
                    Laktózmentes?
                    <input type="checkbox" name="lactoseFree" checked={lactoseFree}
                        onChange={(e) => setLactoseFree(e.target.checked)} />
                </label>
                <br />
                <button type="submit">Felvétel</button>
            </form>

            {formError && <p>{formError}</p>}
            {formSuccess && <p>{formSuccess}</p>}

            <h2>Sütemények listája</h2>
            {cakeLista.length == 0 ? <p>Nincs torta</p> : cakeLista.map(c => (
                <p key={c.id}>{c.name}</p>
            ))}
            <p>{error}</p>
        </>
    )
}