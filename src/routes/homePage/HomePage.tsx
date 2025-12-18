import React, { ReactElement, useState } from 'react';

import { Button, Heading } from '@constellation/core';
import { useContent } from '@interstellar/react-app-content';
import { Link } from '@interstellar/react-app-routing';
import { useAppContext } from 'src/context/AppContext';
import StyledButton from 'components/styledButton/StyledButton';

import { HomePageContent } from './HomePage.config';
import {
  PokemonSection,
  PokemonInput,
  ErrorText,
  PokemonDetails,
  PokemonImage,
} from './HomePage.styled';

function HomePageBlank(): ReactElement {
  const { heading, brandName, paragraph } = useContent<HomePageContent>();
  const [pokemon, setPokemon] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchPokemon = async (pokemonName: string) => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
      );
      if (!response.ok) {
        throw new Error('Pokemon not found');
      }
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon');
      setPokemon(null);
    }
  };
  return (
    <>
      <Heading>
        {heading} {brandName}
      </Heading>
      {paragraph && <p>{paragraph}</p>}

      <PokemonSection>
        <Heading >Pokemon Finder</Heading>

        <PokemonInput
          type="text"
          placeholder="Enter Pokemon name or ID"
        />

        <Button
          onClick={() => {
            const input = document.querySelector('input');
            if (input?.value) fetchPokemon(input.value);
          }}
        >
          Search Pokemon
        </Button>

        {error && <ErrorText>{error}</ErrorText>}

        {pokemon && (
          <PokemonDetails>
            <h3>{pokemon.name.toUpperCase()}</h3>
            <PokemonImage
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
            />
            <p>
              <strong>Height:</strong> {pokemon.height}
            </p>
            <p>
              <strong>Weight:</strong> {pokemon.weight}
            </p>
            <p>
              <strong>Types:</strong>{' '}
              {pokemon.types.map((t: any) => t.type.name).join(', ')}
            </p>
          </PokemonDetails>
        )}
      </PokemonSection>

      <Link to="/about">
        <StyledButton onClick={() => console.log('clicked')}>
          Click me
        </StyledButton>
      </Link>
    </>
  );
}

export default HomePageBlank;
