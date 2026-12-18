import React from "react";
import { ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem } from "@/components/ui/command";

// Escolha de vários serviços com busca; os escolhidos aparecem como etiquetas removíveis.
export default function ServiceMultiSelect({ services = [], value = [], onChange, placeholder = "Buscar e adicionar serviço..." }) {
  const toggle = (id) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);

  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between input-field min-h-[40px] font-normal"
          >
            {placeholder}
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-white border shadow-lg z-[100]" align="start">
          <Command className="rounded-md border-0 bg-white max-h-[280px]">
            <CommandInput placeholder="Buscar serviço..." className="bg-white" />
            <div
              className="overflow-y-auto max-h-[220px] [&_[cmdk-list]]:max-h-none [&_[cmdk-list]]:overflow-visible"
              onWheel={(e) => e.stopPropagation()}
            >
              <CommandList className="bg-white">
                <CommandEmpty>Nenhum serviço encontrado.</CommandEmpty>
                {services.map((s) => (
                  <CommandItem
                    key={s.id}
                    value={s.name}
                    onSelect={() => toggle(s.id)}
                    className="bg-white hover:bg-gray-100 cursor-pointer"
                  >
                    {value.includes(s.id) ? "✓ " : ""}{s.name}
                  </CommandItem>
                ))}
              </CommandList>
            </div>
          </Command>
        </PopoverContent>
      </Popover>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {value.map((id) => {
            const s = services.find((x) => x.id === id);
            return (
              <span key={id} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-200 text-sm">
                {s ? s.name : id}
                <button
                  type="button"
                  onClick={() => toggle(id)}
                  className="hover:bg-gray-300 rounded p-0.5"
                  aria-label="Remover"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
