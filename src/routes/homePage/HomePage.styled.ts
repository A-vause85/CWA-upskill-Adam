import { Link } from '@constellation/core';
import styled from 'styled-components';

const StyledLink = styled(Link)`
  color: #000 !important;
  display: block !important;
  padding-top: 5px !important;
`;

export const PokemonSection = styled.div`
  margin: 20px 0;
  padding: 20px;
  border: 1px solid #ccc;
`;

export const PokemonInput = styled.input`
  padding: 10px;
  margin-right: 10px;
`;

export const ErrorText = styled.p`
  color: red;
`;

export const PokemonDetails = styled.div`
  margin-top: 20px;
`;

export const PokemonImage = styled.img`
  width: 200px;
`;

export default StyledLink;
