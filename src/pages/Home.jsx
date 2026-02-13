
import React, { useState, useEffect } from 'react';
import { getPokemonList, getPokemonDetails, getAllPokemonNames } from '../api/pokeApi';
import PokemonCard from '../components/PokemonCard';
import SearchBar from '../components/SearchBar';

const Home = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [searchResult, setSearchResult] = useState(null);
    const [error, setError] = useState(null);
    const [allPokemon, setAllPokemon] = useState([]);

    const fetchPokemon = async (reset = false) => {
        try {
            setLoading(true);
            const newOffset = reset ? 0 : offset;
            const data = await getPokemonList(20, newOffset);

            if (reset) {
                setPokemon(data.results);
            } else {
                setPokemon(prev => [...prev, ...data.results]);
            }

            setOffset(newOffset + 20);
            setHasMore(data.next !== null);
        } catch (err) {
            console.error(err);
            setError('Failed to load Pokemon.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const initialize = async () => {
            await fetchPokemon(true);
            try {
                const all = await getAllPokemonNames();
                setAllPokemon(all);
            } catch (err) {
                console.error("Failed to load all pokemon for search", err);
            }
        };
        initialize();
    }, []);

    const handleSearch = async (query) => {
        if (!query) {
            setSearchResult(null);
            setError(null);
            return;
        }

        const lowerQuery = query.toLowerCase();
        const filtered = allPokemon.filter(p => p.name.toLowerCase().includes(lowerQuery));

        if (filtered.length > 0) {
            setSearchResult(filtered);
            setError(null);
        } else {
            setSearchResult(null);
            setError(`No Pokemon found matching "${query}"`);
        }
    };

    const clearSearch = () => {
        setSearchResult(null);
        setError(null);
    };

    return (
        <div className="container" style={{ paddingBottom: '50px' }}>
            <SearchBar onSearch={handleSearch} />

            {searchResult && (
                <div style={{ marginBottom: '20px' }}>
                    <button onClick={clearSearch} className="btn btn-primary" style={{ marginBottom: '20px' }}>Back to List</button>
                    <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                        {searchResult.map((p) => {
                            const id = p.url.split('/').filter(Boolean).pop();
                            return <PokemonCard key={id} name={p.name} url={p.url} />;
                        })}
                    </div>
                </div>
            )}

            {error && <div className="text-center" style={{ color: 'red', marginTop: '20px' }}>{error}</div>}

            {!searchResult && !error && (
                <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
                        {pokemon.map((p) => {
                            const id = p.url.split('/').filter(Boolean).pop();
                            return <PokemonCard key={id} name={p.name} url={p.url} />;
                        })}
                    </div>

                    {loading && <div className="text-center mt-2">Loading...</div>}

                    {!loading && hasMore && (
                        <div className="flex-center mt-2" style={{ padding: '20px' }}>
                            <button className="btn btn-primary" onClick={() => fetchPokemon(false)}>
                                Load More
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Home;
