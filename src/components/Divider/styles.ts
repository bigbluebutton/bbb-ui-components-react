import styled from 'styled-components';
import { colorBorderSubtle } from '../../stylesheets/palette';

export const Divider = styled.hr`
  width: 100%;
  border-top: 0px;
  border-right: 0px;
  border-left: 0px;
  border-image: initial;
  border-bottom: 1px solid ${colorBorderSubtle};
  margin: 0px;
`;
