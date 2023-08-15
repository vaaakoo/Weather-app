"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { searchLocations } from "@/services/weather";
import { useWeatherStore } from "@/store/useWeatherStore";
import { useDebounce } from "@/hooks/useDebounce";

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const setLocation = useWeatherStore((state) => state.setLocation);

  const { data: locations, isLoading } = useQuery({
    queryKey: ["locations", debouncedQuery],
    queryFn: () => searchLocations(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
  });

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="flex w-full items-center gap-2 rounded-full border bg-muted/50 px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted">
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search for a city...</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0 sm:w-[400px]" align="start">
        <Command>
          <CommandInput 
            placeholder="Search city..." 
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>
              {isLoading ? "Searching..." : "No results found."}
            </CommandEmpty>
            {locations && locations.length > 0 && (
              <CommandGroup heading="Suggestions">
                {locations.map((loc) => (
                  <CommandItem
                    key={loc.id}
                    value={`${loc.name} ${loc.admin1} ${loc.country}`}
                    onSelect={() => {
                      setLocation(loc);
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <span>{loc.name}</span>
                    <span className="ml-2 text-muted-foreground text-xs">
                      {loc.admin1 ? `${loc.admin1}, ` : ""}{loc.country}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
