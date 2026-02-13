
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPokemonDetails } from '../api/pokeApi';

const typeColors = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    steel: '#B7B7CE',
    fairy: '#D685AD',
};

const PokemonCard = ({ name, url }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    // Extract ID from URL if provided, otherwise we rely on name for fetching
    const id = url ? url.split('/').filter(Boolean).pop() : null;

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                // If we have an ID or name, we can fetch
                const identifier = name || id;
                if (!identifier) return;

                const data = await getPokemonDetails(identifier);
                setDetails(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [name, id]);

    if (loading) {
        return <div className="pokemon-card-skeleton" style={{ height: '300px', backgroundColor: '#eee', borderRadius: '15px', margin: '10px' }}></div>;
    }

    if (!details) return null;

    return (
        <Link to={`/pokemon/${details.id}`} className="pokemon-card">
            <div style={{
                background: 'white',
                borderRadius: '15px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
            }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <img
                        src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default}
                        alt={details.name}
                        style={{ width: '150px', height: '150px', objectFit: 'contain' }}
                    />
                    <h3 style={{ textTransform: 'capitalize', margin: '10px 0', color: '#333' }}>
                        {details.name}
                    </h3>
                    <span style={{ color: '#888', fontSize: '0.9rem' }}>#{String(details.id).padStart(3, '0')}</span>

                    <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', marginTop: '10px' }}>
                        {details.types.map((t) => (
                            <span key={t.type.name} style={{
                                backgroundColor: typeColors[t.type.name] || '#777',
                                color: 'white',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                textTransform: 'capitalize'
                            }}>
                                {t.type.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default PokemonCard;
