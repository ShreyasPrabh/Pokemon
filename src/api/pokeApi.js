
import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemonList = async (limit = 20, offset = 0) => {
    try {
        const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching pokemon list:', error);
        throw error;
    }
};

export const getAllPokemonNames = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/pokemon?limit=10000&offset=0`);
        return response.data.results;
    } catch (error) {
        console.error('Error fetching all pokemon names:', error);
        throw error;
    }
};

export const getPokemonDetails = async (nameOrId) => {
    try {
        const response = await axios.get(`${BASE_URL}/pokemon/${nameOrId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching details for ${nameOrId}:`, error);
        throw error;
    }
};

export const getPokemonSpecies = async (nameOrId) => {
    try {
        const response = await axios.get(`${BASE_URL}/pokemon-species/${nameOrId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching species for ${nameOrId}:`, error);
        throw error;
    }
}
