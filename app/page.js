"use client"

import { useEffect, useRef, useState } from "react";
import { db } from "@/config/firebase";
import { doc, setDoc, getDoc, collection, getDocs } from "firebase/firestore";

export default function Home() {

    const voteForm = useRef(null);
    const [votes, setVotes] = useState([]);
    const [percentages, setPercentages] = useState({});

    const vote = async () => {
        const email = voteForm.current.email.value.trim();
        const name = voteForm.current.name.value.trim();

        if (!email || !name) return alert("Please fill in both fields.");

        const existingVote = await getDoc(doc(db, "votes", email));
        if (existingVote.exists()) {
            return alert("This email has already voted!");
        }

        await setDoc(doc(db, "votes", email), { email, name });

        setVotes(prevVotes => [...prevVotes, { email, name }]);

        voteForm.current.reset();
    }

    const getVotes = async () => {
        const querySnapshot = await getDocs(collection(db, "votes"));
        let v = [];
        querySnapshot.forEach(doc => {
            v.push(doc.data());
        });
        setVotes(v);
    }

    useEffect(() => {
        const counts = {};
        votes.forEach(v => {
            counts[v.name] = (counts[v.name] || 0) + 1;
        });

        const total = votes.length;
        const pct = {};
        for (let name in counts) {
            pct[name] = Math.round((counts[name] / total) * 100);
        }
        setPercentages(pct);
    }, [votes]);

    useEffect(() => {
        const fetchVotes = async () => {
            await getVotes();
        };
        fetchVotes();
    }, []);

    return (
        <>
            <form ref={voteForm}>
                <input type="email" name="email"/>
                <input type="text" name="name"/>
                <button onClick={vote} type="button">Vote!</button>
            </form>

            <ul>
                {Object.entries(percentages).map(([name, pct]) => (
                    <li key={name}>
                        {name} — {pct}%
                    </li>
                ))}
            </ul>
        </>
    );
}
