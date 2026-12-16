import { getSpecRows, type ModelSpec } from "@/lib/models"

export function SpecTable({ spec }: { spec: ModelSpec }) {
  return (
    <table className="my-4.5 w-full border-collapse text-sm sm:text-[15px]">
      <tbody>
        {getSpecRows(spec).map((row) => (
          <tr key={row.label} className="border-b">
            <th scope="row" className="py-2.5 pr-3 text-left font-normal">
              {row.label}
            </th>
            <td className="py-2.5 text-right font-semibold">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
