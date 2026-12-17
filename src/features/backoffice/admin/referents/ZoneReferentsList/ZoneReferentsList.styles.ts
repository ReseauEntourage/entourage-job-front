import { styled } from 'styled-components';
import { BREAKPOINTS, COLORS } from '@/src/constants/styles';

export const StyledZoneReferentsPage = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 24px 50px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: ${BREAKPOINTS.desktop}px) {
    padding: 24px 16px 40px;
    gap: 16px;
  }
`;

export const StyledZoneReferentsHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    margin: 0;
  }

  > p:last-child {
    max-width: 760px;
  }
`;

export const StyledZoneCard = styled.section`
  background: ${COLORS.white};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 20px 24px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: ${BREAKPOINTS.desktop}px) {
    padding: 16px 16px 4px;
  }
`;

export const StyledZoneCardHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  h4 {
    margin: 0;
  }
`;

/**
 * The mockup draws the table as a plain grid: header and line filets, no
 * zebra nor framed rows, so the default look of `Table` is reset here.
 */
export const StyledZoneTable = styled.div`
  overflow-x: auto;

  table {
    min-width: 1040px;
    border-spacing: 0;
    table-layout: fixed;
  }

  th {
    padding: 8px 8px 8px 0;
    border-bottom: 1px solid ${COLORS.gray};
    color: ${COLORS.darkGray};
    font-size: 14px;
    font-weight: normal;
    text-align: left;
  }

  th:nth-child(1) {
    width: 140px;
  }
  th:nth-child(2) {
    width: 250px;
  }
  th:nth-child(4) {
    width: 200px;
  }
  th:nth-child(5) {
    width: 140px;
  }
  th:nth-child(6) {
    width: 130px;
  }

  tr {
    height: auto;
    background-color: transparent !important;
  }

  td,
  td:first-child,
  td:last-child {
    padding: 12px 8px 12px 0;
    border: none;
    border-bottom: 1px solid ${COLORS.extraLightGray};
  }
`;
