import { ModelCard } from "@/components/models/model-card"
import type { HondaModel } from "@/lib/models"

export function ModelGrid({ models }: { models: HondaModel[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5.5">
      {models.map((model) => (
        <ModelCard key={model.id} model={model} />
      ))}
    </div>
  )
}
