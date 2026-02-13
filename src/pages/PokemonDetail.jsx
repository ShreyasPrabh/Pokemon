
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemonDetails, getPokemonSpecies } from '../api/pokeApi';

const PokemonDetail = () => {
    const { id } = useParams();
    const [details, setDetails] = useState(null);
    const [species, setSpecies] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [detailsData, speciesData] = await Promise.all([
                    getPokemonDetails(id),
                    getPokemonSpecies(id)
                ]);
                setDetails(detailsData);
                setSpecies(speciesData);
            } catch (err) {
                setError('Failed to load Pokemon details.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return <div className="text-center mt-2">Loading...</div>;
    if (error) return <div className="text-center mt-2" style={{ color: 'red' }}>{error}</div>;
    if (!details) return null;

    const description = species?.flavor_text_entries?.find(entry => entry.language.name === 'en')?.flavor_text.replace(/\f/g, ' ') || 'No description available.';

    return (
        <div className="container" style={{ marginTop: '30px', paddingBottom: '50px' }}>
            <Link to="/" className="btn" style={{ background: '#ddd', marginBottom: '20px', display: 'inline-block' }}>&larr; Back</Link>

            <div style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '50px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <img
                            src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default}
                            alt={details.name}
                            style={{ width: '300px', maxWidth: '100%', height: 'auto' }}
                        />
                    </div>

                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h1 style={{ textTransform: 'capitalize', fontSize: '2.5rem', marginBottom: '10px' }}>{details.name}</h1>
                            <span style={{ fontSize: '1.5rem', color: '#888' }}>#{String(details.id).padStart(3, '0')}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            {details.types.map((t) => (
                                <span key={t.type.name} style={{
                                    backgroundColor: `var(--type-${t.type.name})`, // Relying on CSS variables or fallback
                                    padding: '5px 15px',
                                    borderRadius: '20px',
                                    color: 'white',
                                    textTransform: 'capitalize',
                                    fontWeight: 'bold'
                                }}>
                                    {t.type.name}
                                </span>
                            ))}
                        </div>

                        <p style={{ fontSize: '1.1rem', marginBottom: '30px', color: '#555', lineHeight: '1.8' }}>
                            {description}
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div style={{ background: '#f8f8f8', padding: '20px', borderRadius: '15px' }}>
                                <h3 style={{ marginBottom: '15px' }}>Stats</h3>
                                {details.stats.map(s => (
                                    <div key={s.stat.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{ width: '100px', textTransform: 'capitalize', fontWeight: 'bold', fontSize: '0.9rem' }}>{s.stat.name.replace('-', ' ')}</span>
                                        <div style={{ flex: 1, height: '8px', background: '#ddd', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{
                                                width: `${Math.min(s.base_stat, 100)}%`,
                                                background: 'var(--primary)',
                                                height: '100%'
                                            }}></div>
                                        </div>
                                        <span style={{ width: '40px', textAlign: 'right', fontWeight: 'bold' }}>{s.base_stat}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ background: '#f8f8f8', padding: '20px', borderRadius: '15px' }}>
                                <h3 style={{ marginBottom: '15px' }}>Info</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <div><strong>Height:</strong> {details.height / 10} m</div>
                                    <div><strong>Weight:</strong> {details.weight / 10} kg</div>
                                    <div><strong>Base Exp:</strong> {details.base_experience}</div>
                                    <div>
                                        <strong>Abilities:</strong>
                                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '5px' }}>
                                            {details.abilities.map(a => (
                                                <li key={a.ability.name} style={{ textTransform: 'capitalize' }}>
                                                    {a.ability.name.replace('-', ' ')}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PokemonDetail;
