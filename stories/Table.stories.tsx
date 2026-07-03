import React from "react";
import type { Meta } from "@storybook/react";
import { Table, TableColumn } from "@nocturne/react";

const meta: Meta = { title: "Components/Table" };
export default meta;

interface Gig {
  id: string;
  gig: string;
  fixer: string;
  district: string;
  payout: number;
}

const gigs: Gig[] = [
  { id: "g1", gig: "The Pickup", fixer: "Dexter DeShawn", district: "Watson", payout: 12000 },
  { id: "g2", gig: "Ghost Town", fixer: "Rogue", district: "Badlands", payout: 30000 },
  { id: "g3", gig: "Gimme Danger", fixer: "Goro Takemura", district: "Westbrook", payout: 18500 },
  { id: "g4", gig: "Riders on the Storm", fixer: "Panam", district: "Badlands", payout: 9000 },
  { id: "g5", gig: "I Walk the Line", fixer: "Mr. Hands", district: "Pacifica", payout: 22000 },
];

const columns: TableColumn<Gig>[] = [
  { key: "gig", header: "Gig", sortable: true },
  { key: "fixer", header: "Fixer", sortable: true },
  { key: "district", header: "District" },
  {
    key: "payout",
    header: "Payout (eddies)",
    num: true,
    sortable: true,
    sortValue: (row) => row.payout,
    render: (row) => row.payout.toLocaleString(),
  },
];

export const GigBoard = () => (
  <Table columns={columns} data={gigs} rowKey={(row) => row.id} striped />
);

export const PlainHtml = () => (
  <table className="noct-table noct-table--striped">
    <thead>
      <tr>
        <th>Daemon</th>
        <th>Target</th>
        <th className="noct-table__cell--num">RAM cost</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ping</td>
        <td>Arasaka ICE</td>
        <td className="noct-table__cell--num">2</td>
      </tr>
      <tr>
        <td>Short Circuit</td>
        <td>Militech drone</td>
        <td className="noct-table__cell--num">6</td>
      </tr>
      <tr>
        <td>System Reset</td>
        <td>Maelstrom netrunner</td>
        <td className="noct-table__cell--num">10</td>
      </tr>
    </tbody>
  </table>
);
